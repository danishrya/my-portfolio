const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testFooter() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-footer-' + Date.now();
  const port = 9271;
  
  const chromeProc = spawn(chromePath, [
    '--headless',
    `--remote-debugging-port=${port}`,
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,960',
    'http://localhost:3000'
  ], { detached: true, stdio: 'ignore' });
  
  let tabs = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 400));
    try {
      tabs = await new Promise((resolve) => {
        http.get(`http://localhost:${port}/json`, (res) => {
          let data = '';
          res.on('data', chunk => data += chunk);
          res.on('end', () => {
            try { resolve(JSON.parse(data)); } catch (e) { resolve(null); }
          });
        }).on('error', () => resolve(null));
      });
      if (tabs && tabs.find(t => t.type === 'page')) break;
    } catch {}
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
  await new Promise(r => setTimeout(r, 2000));
  
  // Dismiss splash screen
  await send('Runtime.evaluate', {
    expression: `
      window.dispatchEvent(new WheelEvent('wheel', { deltaY: 100 }));
      const scrollBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('SCROLL DOWN TO ENTER'));
      if (scrollBtn) scrollBtn.click();
    `
  });
  await new Promise(r => setTimeout(r, 1400));

  // Disable smooth scroll and scroll to absolute bottom
  await send('Runtime.evaluate', {
    expression: `
      document.documentElement.style.scrollBehavior = 'auto';
      document.body.style.scrollBehavior = 'auto';
      window.scrollTo(0, document.body.scrollHeight);
      
      const nameInput = document.getElementById('name');
      if (nameInput) {
        nameInput.value = 'Danish Ardyanda // Enterprise Client';
        nameInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const msgInput = document.getElementById('message');
      if (msgInput) {
        msgInput.value = 'Inquiry for Next.js 16 and Flutter fullstack system architecture.';
        msgInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const cassetteBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('PLAY CASSETTE'));
      if (cassetteBtn) cassetteBtn.click();
    `
  });
  await new Promise(r => setTimeout(r, 800));

  const artifactDir = '/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';
  const footerShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, '07_footer_cassette_and_hex.png'), Buffer.from(footerShot.data, 'base64'));
  console.log('Saved 07_footer_cassette_and_hex.png');

  process.exit(0);
}

testFooter().catch(err => {
  console.error(err);
  process.exit(1);
});
