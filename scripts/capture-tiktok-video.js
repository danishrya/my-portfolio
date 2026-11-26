const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function captureTikTokVideo() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-tiktok-video-' + Date.now();
  const port = 9360;
  
  console.log('Spawning Chrome for TikTok video capture...');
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

  await new Promise(r => setTimeout(r, 5000));

  // Find video element and play it
  const videoDetails = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const v = document.querySelector('video');
        if (v) {
          v.play();
          return {
            src: v.src || v.currentSrc,
            duration: v.duration,
            currentTime: v.currentTime,
            paused: v.paused,
            videoWidth: v.videoWidth,
            videoHeight: v.videoHeight
          };
        }
        return { noVideo: true };
      })()
    `,
    returnByValue: true
  });
  console.log('Video details:', JSON.stringify(videoDetails?.result?.value));

  // Wait 2s and take frame 1
  await new Promise(r => setTimeout(r, 2000));
  let shot = await send('Page.captureScreenshot', { format: 'png' });
  save('tiktok_frame_1.png', shot.data);

  // Seek video 3 seconds forward
  await send('Runtime.evaluate', { expression: 'if(document.querySelector("video")) document.querySelector("video").currentTime = 5;' });
  await new Promise(r => setTimeout(r, 1500));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('tiktok_frame_2.png', shot.data);

  // Seek video 10 seconds forward
  await send('Runtime.evaluate', { expression: 'if(document.querySelector("video")) document.querySelector("video").currentTime = 10;' });
  await new Promise(r => setTimeout(r, 1500));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('tiktok_frame_3.png', shot.data);

  // Seek video 15 seconds forward
  await send('Runtime.evaluate', { expression: 'if(document.querySelector("video")) document.querySelector("video").currentTime = 15;' });
  await new Promise(r => setTimeout(r, 1500));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('tiktok_frame_4.png', shot.data);

  chromeProc.kill();
  process.exit(0);
}

captureTikTokVideo().catch(console.error);
