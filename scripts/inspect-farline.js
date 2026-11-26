const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function inspectFarline() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-farline-' + Date.now();
  const port = 9380;
  const targetUrl = 'https://farline.framer.website';
  
  console.log('Spawning Chrome for Farline Framer site:', targetUrl);
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,960',
    targetUrl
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

  const artifactDir = '/Users/dwicompany/.gemini/antigravity/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';
  const save = (name, data) => {
    fs.writeFileSync(path.join(artifactDir, name), Buffer.from(data, 'base64'));
    console.log('Saved', name);
  };

  console.log('Waiting for Farline to load...');
  await new Promise(r => setTimeout(r, 4000));

  let shot1 = await send('Page.captureScreenshot', { format: 'png' });
  save('farline_home.png', shot1.data);

  // Get DOM details
  const domInfo = await send('Runtime.evaluate', {
    expression: `
      (() => {
        return {
          title: document.title,
          links: Array.from(document.querySelectorAll('a')).map(a => ({ text: a.innerText, href: a.href })),
          headings: Array.from(document.querySelectorAll('h1, h2, h3, p')).map(p => p.innerText).slice(0, 30)
        };
      })()
    `,
    returnByValue: true
  });
  console.log('DOM Info:', JSON.stringify(domInfo?.result?.value, null, 2));

  // Let's scroll or interact to find the clothesline project section
  // Let's take screenshot after scroll
  await send('Runtime.evaluate', { expression: 'window.scrollBy(0, 800)' });
  await new Promise(r => setTimeout(r, 1500));
  let shot2 = await send('Page.captureScreenshot', { format: 'png' });
  save('farline_scroll1.png', shot2.data);

  await send('Runtime.evaluate', { expression: 'window.scrollBy(0, 800)' });
  await new Promise(r => setTimeout(r, 1500));
  let shot3 = await send('Page.captureScreenshot', { format: 'png' });
  save('farline_scroll2.png', shot3.data);

  try { chromeProc.kill(); } catch (e) {}
  process.exit(0);
}

inspectFarline().catch(console.error);
