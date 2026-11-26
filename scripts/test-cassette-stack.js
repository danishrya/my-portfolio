const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testCassetteStack() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-profile-' + Date.now();
  
  console.log('Spawning headless Chrome...');
  const chromeProc = spawn(chromePath, [
    '--headless',
    '--remote-debugging-port=9225',
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,960',
    'http://localhost:3000'
  ], { detached: true, stdio: 'ignore' });
  
  await new Promise(r => setTimeout(r, 2000));
  
  const tabs = await new Promise((resolve, reject) => {
    http.get('http://localhost:9225/json', (res) => {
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
  console.log('Connected to Chrome DevTools Protocol on port 9225');
  
  await new Promise(r => setTimeout(r, 1500));
  
  const artifactDir = '/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';
  
  // 1. Initial screenshot with Tape 1 active
  const initialShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'cassette_stack_tape1.png'), Buffer.from(initialShot.data, 'base64'));
  console.log('Saved cassette_stack_tape1.png');
  
  // 2. Click on Tape 2 in the stack
  const clickTape2 = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const tapes = Array.from(document.querySelectorAll('div')).filter(el => el.textContent && el.textContent.includes('TAPE 02 · SIDE B'));
        const target = tapes[tapes.length - 1] || document.querySelector('[data-tape="1"]');
        if (target) {
          target.click();
          return 'Tape 2 clicked!';
        }
        return 'Tape 2 not found';
      })()
    `
  });
  console.log(clickTape2);
  
  await new Promise(r => setTimeout(r, 800));
  
  // 3. Capture screenshot after switching to Tape 2
  const tape2Shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'cassette_stack_tape2.png'), Buffer.from(tape2Shot.data, 'base64'));
  console.log('Saved cassette_stack_tape2.png');
  
  // 4. Click on Tape 3 in the stack
  const clickTape3 = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const tapes = Array.from(document.querySelectorAll('div')).filter(el => el.textContent && el.textContent.includes('TAPE 03 · SIDE C'));
        const target = tapes[tapes.length - 1];
        if (target) {
          target.click();
          return 'Tape 3 clicked!';
        }
        return 'Tape 3 not found';
      })()
    `
  });
  console.log(clickTape3);
  
  await new Promise(r => setTimeout(r, 800));
  
  // 5. Capture screenshot after switching to Tape 3
  const tape3Shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'cassette_stack_tape3.png'), Buffer.from(tape3Shot.data, 'base64'));
  console.log('Saved cassette_stack_tape3.png');
  
  ws.close();
  try { process.kill(-chromeProc.pid); } catch(e) {}
  try { chromeProc.kill('SIGKILL'); } catch(e) {}
  console.log('Done testing cassette stack!');
  process.exit(0);
}

testCassetteStack().catch((err) => {
  console.error(err);
  process.exit(1);
});
