const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testNewSongs() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-songs-' + Date.now();
  
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9266',
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,960',
    'http://localhost:3000'
  ], { detached: true, stdio: 'ignore' });
  
  let tabs = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 600));
    try {
      tabs = await new Promise((resolve, reject) => {
        const req = http.get('http://127.0.0.1:9266/json', (res) => {
          let data = '';
          res.on('data', chunk => data += chunk);
          res.on('end', () => {
            try { resolve(JSON.parse(data)); } catch (e) { resolve(null); }
          });
        });
        req.on('error', reject);
        req.setTimeout(800, () => req.destroy(new Error('timeout')));
      });
      if (tabs && tabs.length > 0) break;
    } catch (e) {}
  }
  
  if (!tabs || tabs.length === 0) {
    console.error('Failed to get DevTools tabs on port 9266');
    process.exit(1);
  }
  
  const pageTab = tabs.find(t => t.type === 'page') || tabs[0];
  const ws = new globalThis.WebSocket(pageTab.webSocketDebuggerUrl);
  let id = 1;
  const send = (method, params = {}) => new Promise((resolve) => {
    const msgId = id++;
    const handler = (event) => {
      const resp = JSON.parse(event.data);
      if (resp.id === msgId) {
        ws.removeEventListener('message', handler);
        resolve(resp.result);
      }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id: msgId, method, params }));
  });
  
  await new Promise(r => ws.onopen = r);
  console.log('Connected to Chrome DevTools Protocol');
  
  await new Promise(r => setTimeout(r, 2000));
  
  const artifactDir = '/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';
  
  // Capture Splash screen with 5 songs in crate
  const shot1 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'new_songs_crate.png'), Buffer.from(shot1.data, 'base64'));
  console.log('Saved new_songs_crate.png');
  
  // Click on LP 02 (Dongker - Lautan Bunga)
  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const sleeves = Array.from(document.querySelectorAll('.cursor-pointer'));
        const lp2 = sleeves.find(s => s.textContent && s.textContent.includes('LP 02'));
        if (lp2) lp2.click();
      })()
    `
  });
  
  await new Promise(r => setTimeout(r, 1000));
  const shot2 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'new_songs_dongker_selected.png'), Buffer.from(shot2.data, 'base64'));
  console.log('Saved new_songs_dongker_selected.png');
  
  ws.close();
  try { process.kill(-chromeProc.pid); } catch(e) {}
  try { chromeProc.kill('SIGKILL'); } catch(e) {}
  process.exit(0);
}

testNewSongs().catch(err => {
  console.error(err);
  process.exit(1);
});
