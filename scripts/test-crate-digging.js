const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testCrateDigging() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-crate-' + Date.now();
  
  console.log('Spawning headless Chrome for crate digging...');
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9230',
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,960',
    'http://localhost:3000'
  ], { detached: true, stdio: 'ignore' });
  
  let tabs = null;
  for (let i = 0; i < 15; i++) {
    await new Promise(r => setTimeout(r, 600));
    try {
      tabs = await new Promise((resolve, reject) => {
        const req = http.get('http://127.0.0.1:9230/json', (res) => {
          let data = '';
          res.on('data', chunk => data += chunk);
          res.on('end', () => resolve(JSON.parse(data)));
        });
        req.on('error', reject);
        req.setTimeout(500, () => req.destroy(new Error('timeout')));
      });
      if (tabs && tabs.length > 0) break;
    } catch (e) {}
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
  
  await new Promise(r => ws.onopen = r);
  console.log('Connected to Chrome DevTools Protocol');
  
  await new Promise(r => setTimeout(r, 2500));
  const artifactDir = '/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';
  
  // 1. Initial screenshot with LP 01 active
  const initialShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'crate_lp01_active.png'), Buffer.from(initialShot.data, 'base64'));
  console.log('Saved crate_lp01_active.png');
  
  // 2. Click on LP 02 in the crate
  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const spines = Array.from(document.querySelectorAll('div')).filter(el => el.textContent && el.textContent.includes('LP 02'));
        const target = spines[spines.length - 1];
        if (target) {
          target.click();
          return 'Clicked LP 02';
        }
        return 'LP 02 not found';
      })()
    `
  });
  
  await new Promise(r => setTimeout(r, 800));
  const lp2Shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'crate_lp02_active.png'), Buffer.from(lp2Shot.data, 'base64'));
  console.log('Saved crate_lp02_active.png');
  
  // 3. Click on LP 04 (Bandung Rain)
  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent === 'LP 04');
        if (btn) {
          btn.click();
          return 'Clicked LP 04';
        }
        return 'LP 04 not found';
      })()
    `
  });
  
  await new Promise(r => setTimeout(r, 800));
  const lp4Shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'crate_lp04_active.png'), Buffer.from(lp4Shot.data, 'base64'));
  console.log('Saved crate_lp04_active.png');
  
  ws.close();
  try { process.kill(-chromeProc.pid); } catch(e) {}
  try { chromeProc.kill('SIGKILL'); } catch(e) {}
  console.log('Done testing crate digging!');
  process.exit(0);
}

testCrateDigging().catch(console.error);
