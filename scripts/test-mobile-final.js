const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testMobileFinal() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-tiktok-mobile-' + Date.now();
  const artifactDir = '/Users/dwicompany/.gemini/antigravity/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';

  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9241',
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=390,844',
    'http://localhost:3000'
  ], { detached: true, stdio: 'ignore' });

  let tabs = null;
  for (let i = 0; i < 20; i++) {
    await new Promise(r => setTimeout(r, 600));
    try {
      tabs = await new Promise((resolve, reject) => {
        const req = http.get('http://127.0.0.1:9241/json', (res) => {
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

  await new Promise(r => ws.addEventListener('open', r));
  await send('Page.enable');
  await new Promise(r => setTimeout(r, 2000));

  const mobileHero = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'v15_mobile_hero.png'), Buffer.from(mobileHero.data, 'base64'));
  console.log('Saved v15_mobile_hero.png');

  ws.close();
  try { chromeProc.kill(); } catch (e) {}
}

testMobileFinal().catch(console.error);
