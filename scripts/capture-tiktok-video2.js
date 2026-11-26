const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function captureRemainingFrames() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-tiktok-video2-' + Date.now();
  const port = 9365;
  
  console.log('Spawning Chrome for TikTok video capture remaining frames...');
  const chromeProc = spawn(chromePath, [
    '--headless',
    `--remote-debugging-port=${port}`,
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1280,800',
    '--autoplay-policy=no-user-gesture-required',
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

  await new Promise(r => setTimeout(r, 4000));

  // Seek video 25 seconds
  await send('Runtime.evaluate', { expression: 'if(document.querySelector("video")) document.querySelector("video").currentTime = 25;' });
  await new Promise(r => setTimeout(r, 1500));
  let shot = await send('Page.captureScreenshot', { format: 'png' });
  save('tiktok_frame_5_projects.png', shot.data);

  // Seek video 38 seconds
  await send('Runtime.evaluate', { expression: 'if(document.querySelector("video")) document.querySelector("video").currentTime = 38;' });
  await new Promise(r => setTimeout(r, 1500));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('tiktok_frame_6_skills_contact.png', shot.data);

  // Seek video 48 seconds
  await send('Runtime.evaluate', { expression: 'if(document.querySelector("video")) document.querySelector("video").currentTime = 48;' });
  await new Promise(r => setTimeout(r, 1500));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('tiktok_frame_7_end.png', shot.data);

  chromeProc.kill();
  process.exit(0);
}

captureRemainingFrames().catch(console.error);
