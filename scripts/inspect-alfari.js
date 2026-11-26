const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function inspectAlfari() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-alfari-' + Date.now();
  const port = 9345;
  
  console.log('Spawning Chrome for alfari.my.id...');
  const chromeProc = spawn(chromePath, [
    '--headless',
    `--remote-debugging-port=${port}`,
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,960',
    'https://alfari.my.id'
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

  // Wait 3s for alfari.my.id to render
  await new Promise(r => setTimeout(r, 3000));

  let shot = await send('Page.captureScreenshot', { format: 'png' });
  save('tiktok_ref_alfari_home.png', shot.data);

  // Scroll down a bit
  await send('Runtime.evaluate', { expression: 'window.scrollBy(0, 800)' });
  await new Promise(r => setTimeout(r, 1000));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('tiktok_ref_alfari_scroll1.png', shot.data);

  await send('Runtime.evaluate', { expression: 'window.scrollBy(0, 800)' });
  await new Promise(r => setTimeout(r, 1000));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('tiktok_ref_alfari_scroll2.png', shot.data);

  // Get text content of sections or components
  const pageInfo = await send('Runtime.evaluate', {
    expression: `
      JSON.stringify({
        title: document.title,
        navItems: Array.from(document.querySelectorAll('nav a, header a')).map(a => a.textContent.trim()),
        sections: Array.from(document.querySelectorAll('section')).map(s => ({ id: s.id, heading: s.querySelector('h1, h2, h3')?.textContent.trim() })),
        buttons: Array.from(document.querySelectorAll('button')).map(b => b.textContent.trim()).filter(Boolean)
      })
    `,
    returnByValue: true
  });
  console.log('Alfari Page Info:', pageInfo?.result?.value);

  chromeProc.kill();
  process.exit(0);
}

inspectAlfari().catch(console.error);
