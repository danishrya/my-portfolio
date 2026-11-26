const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testMusicStack() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-music-' + Date.now();
  const port = 9320;

  console.log('Spawning headless Chrome on port ' + port + '...');
  const chromeProc = spawn(chromePath, [
    '--headless',
    `--remote-debugging-port=${port}`,
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,960',
    'http://localhost:3000/music'
  ], { detached: true, stdio: 'ignore' });

  let tabs = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 400));
    try {
      tabs = await new Promise((resolve) => {
        http.get(`http://127.0.0.1:${port}/json`, (res) => {
          let data = '';
          res.on('data', chunk => data += chunk);
          res.on('end', () => {
            try { resolve(JSON.parse(data)); } catch (e) { resolve(null); }
          });
        }).on('error', () => resolve(null));
      });
      if (tabs && tabs.find(t => t.type === 'page')) break;
    } catch { }
  }

  if (!tabs) {
    console.error('Could not connect to Chrome debugger');
    chromeProc.kill();
    process.exit(1);
  }

  const pageTab = tabs.find(t => t.type === 'page');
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

  await new Promise(r => ws.addEventListener('open', r));

  const artifactDir = '/Users/dwicompany/.gemini/antigravity/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';
  const save = (name, data) => {
    fs.writeFileSync(path.join(artifactDir, name), Buffer.from(data, 'base64'));
    console.log('Saved', name);
  };

  // Wait 3.5s for page and new images to load
  await new Promise(r => setTimeout(r, 3500));

  let shot = await send('Page.captureScreenshot', { format: 'png' });
  save('v10_official_artist_vinyl_stack.png', shot.data);

  // Switch to Rak Piringan view
  console.log('Switching to Rak Piringan view...');
  await send('Runtime.evaluate', {
    expression: `
      const btns = Array.from(document.querySelectorAll('button'));
      const rackBtn = btns.find(b => b.textContent.includes('Rak Piringan'));
      if (rackBtn) rackBtn.click();
    `
  });
  await new Promise(r => setTimeout(r, 800));

  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('v10_official_artist_rack_view.png', shot.data);

  console.log('Done capturing official artist covers!');
  chromeProc.kill();
  process.exit(0);
}

testMusicStack().catch(err => {
  console.error(err);
  process.exit(1);
});