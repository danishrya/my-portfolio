const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testVinylStack() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-vinyl-' + Date.now();
  
  console.log('Spawning headless Chrome...');
  const chromeProc = spawn(chromePath, [
    '--headless',
    '--remote-debugging-port=9227',
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,960',
    'http://localhost:3000'
  ], { detached: true, stdio: 'ignore' });
  
  await new Promise(r => setTimeout(r, 2000));
  
  const tabs = await new Promise((resolve, reject) => {
    http.get('http://localhost:9227/json', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });
  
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
  
  await new Promise(r => setTimeout(r, 1500));
  
  const artifactDir = '/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';
  
  // 1. Initial screenshot with Vinyl Stack Tape 1
  const initialShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'vinyl_stack_disc1.png'), Buffer.from(initialShot.data, 'base64'));
  console.log('Saved vinyl_stack_disc1.png');
  
  // 2. Click on the 2nd vinyl disc in the stack
  const clickDisc2 = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const discs = Array.from(document.querySelectorAll('div[title*="Klik piringan"]'));
        if (discs[1]) {
          discs[1].click();
          return 'Clicked 2nd vinyl disc in stack!';
        }
        return '2nd disc not found';
      })()
    `
  });
  console.log(clickDisc2);
  
  await new Promise(r => setTimeout(r, 800));
  
  // 3. Capture screenshot of Disc 2 active
  const disc2Shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'vinyl_stack_disc2.png'), Buffer.from(disc2Shot.data, 'base64'));
  console.log('Saved vinyl_stack_disc2.png');
  
  // 4. Click on the 3rd vinyl disc in the stack
  const clickDisc3 = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const discs = Array.from(document.querySelectorAll('div[title*="Klik piringan"]'));
        if (discs[2]) {
          discs[2].click();
          return 'Clicked 3rd vinyl disc in stack!';
        }
        return '3rd disc not found';
      })()
    `
  });
  console.log(clickDisc3);
  
  await new Promise(r => setTimeout(r, 800));
  
  // 5. Capture screenshot of Disc 3 active
  const disc3Shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'vinyl_stack_disc3.png'), Buffer.from(disc3Shot.data, 'base64'));
  console.log('Saved vinyl_stack_disc3.png');
  
  ws.close();
  try { process.kill(-chromeProc.pid); } catch(e) {}
  try { chromeProc.kill('SIGKILL'); } catch(e) {}
  console.log('Done testing vinyl stack!');
  process.exit(0);
}

testVinylStack().catch(console.error);
