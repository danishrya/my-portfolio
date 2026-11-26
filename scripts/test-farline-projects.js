const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testFarlineProjects() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-farline-projects-' + Date.now();
  const port = 9395;
  const artifactDir = '/Users/dwicompany/.gemini/antigravity/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';

  console.log('Spawning Chrome for testing Farline Projects on localhost:3000...');
  const chromeProc = spawn(chromePath, [
    '--headless=new',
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
        http.get(`http://127.0.0.1:${port}/json`, (res) => {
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

  await new Promise(r => ws.addEventListener('open', r));

  const save = (name, data) => {
    fs.writeFileSync(path.join(artifactDir, name), Buffer.from(data, 'base64'));
    console.log('Saved', name);
  };

  await new Promise(r => setTimeout(r, 2000));

  // 1. Scroll directly to projects section
  await send('Runtime.evaluate', {
    expression: `document.getElementById('projects').scrollIntoView({ behavior: 'instant', block: 'start' })`
  });
  await new Promise(r => setTimeout(r, 1200));

  let shot1 = await send('Page.captureScreenshot', { format: 'png' });
  save('v16_farline_clothesline_plate1.png', shot1.data);

  // 2. Click "Next" button in the projects section
  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const nextBtns = Array.from(document.querySelectorAll('button')).filter(b => b.innerText.includes('Next') || b.getAttribute('aria-label') === 'Next Project');
        if (nextBtns.length > 0) nextBtns[0].click();
      })()
    `
  });
  await new Promise(r => setTimeout(r, 1000));

  let shot2 = await send('Page.captureScreenshot', { format: 'png' });
  save('v16_farline_clothesline_plate2.png', shot2.data);

  // 3. Click "Inspect" to open Dossier Modal
  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const inspectBtns = Array.from(document.querySelectorAll('button')).filter(b => b.innerText.includes('Inspect'));
        if (inspectBtns.length > 0) inspectBtns[0].click();
      })()
    `
  });
  await new Promise(r => setTimeout(r, 1000));

  let shot3 = await send('Page.captureScreenshot', { format: 'png' });
  save('v16_farline_dossier_modal.png', shot3.data);

  // Close modal and switch to Grid
  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const closeBtn = document.querySelector('button[aria-label="Close"]') || Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Back to Clothesline'));
        if (closeBtn) closeBtn.click();
      })()
    `
  });
  await new Promise(r => setTimeout(r, 600));

  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const gridBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Grid'));
        if (gridBtn) gridBtn.click();
      })()
    `
  });
  await new Promise(r => setTimeout(r, 800));

  let shot4 = await send('Page.captureScreenshot', { format: 'png' });
  save('v16_farline_grid_mode.png', shot4.data);

  try { chromeProc.kill(); } catch (e) {}
  process.exit(0);
}

testFarlineProjects().catch(console.error);
