const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function inspectTikTok() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-tiktok-' + Date.now();
  const port = 9350;
  
  console.log('Spawning Chrome for TikTok video...');
  const chromeProc = spawn(chromePath, [
    '--headless',
    `--remote-debugging-port=${port}`,
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1280,800',
    'https://www.tiktok.com/@mie_ayamm__3/video/7701238531909340434'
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

  // Wait 4s for TikTok page to load
  await new Promise(r => setTimeout(r, 4000));

  let shot = await send('Page.captureScreenshot', { format: 'png' });
  save('tiktok_video_page_screenshot.png', shot.data);

  const metaInfo = await send('Runtime.evaluate', {
    expression: `
      JSON.stringify({
        title: document.title,
        desc: document.querySelector('meta[name="description"]')?.content || document.querySelector('meta[property="og:description"]')?.content,
        author: document.querySelector('[data-e2e="user-title"]')?.textContent || '',
        videoText: document.querySelector('[data-e2e="browse-video-desc"]')?.textContent || document.querySelector('h1')?.textContent || '',
        music: document.querySelector('[data-e2e="browse-music"]')?.textContent || '',
        bodyText: document.body.innerText.slice(0, 1000)
      })
    `,
    returnByValue: true
  });
  console.log('TikTok Meta Info:', metaInfo?.result?.value);

  chromeProc.kill();
  process.exit(0);
}

inspectTikTok().catch(console.error);
