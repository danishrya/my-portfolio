const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function captureNewTikTok() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-tiktok-new-' + Date.now();
  const port = 9370;
  const targetUrl = 'https://www.tiktok.com/@th3jettt/video/7699680888124083476';
  
  console.log('Spawning Chrome for TikTok video capture:', targetUrl);
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1280,900',
    '--autoplay-policy=no-user-gesture-required',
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

  console.log('Waiting for TikTok page to load...');
  await new Promise(r => setTimeout(r, 6000));

  // Extract page metadata, video description, bio, or links
  const pageMeta = await send('Runtime.evaluate', {
    expression: `
      (() => {
        return {
          title: document.title,
          desc: document.querySelector('meta[name="description"]')?.content,
          ogDesc: document.querySelector('meta[property="og:description"]')?.content,
          text: document.body?.innerText?.slice(0, 1000)
        };
      })()
    `,
    returnByValue: true
  });
  console.log('Page Meta:', JSON.stringify(pageMeta?.result?.value, null, 2));

  // Check video element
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
  console.log('Video details:', JSON.stringify(videoDetails?.result?.value, null, 2));

  const duration = videoDetails?.result?.value?.duration || 20;
  console.log(`Video duration is ${duration}s. Capturing key timestamps...`);

  // Take full screenshot of page first
  let initialShot = await send('Page.captureScreenshot', { format: 'png' });
  save('tiktok2_initial_page.png', initialShot.data);

  // Focus directly on the video player if possible, or seek through timestamps
  const timestamps = [1, 3, 6, 9, 12, 15, 18, 22, 26, 30].filter(t => t < duration);
  if (timestamps.length === 0) timestamps.push(2, 5, 8, 12);

  for (let i = 0; i < timestamps.length; i++) {
    const t = timestamps[i];
    await send('Runtime.evaluate', {
      expression: `
        (() => {
          const v = document.querySelector('video');
          if (v) {
            v.pause();
            v.currentTime = ${t};
          }
        })()
      `
    });
    await new Promise(r => setTimeout(r, 1200));

    // Try to get bounding rect of video or container
    const videoRect = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const v = document.querySelector('video') || document.querySelector('[data-e2e="browse-video"]') || document.body;
          const rect = v.getBoundingClientRect();
          return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
        })()
      `,
      returnByValue: true
    });

    const rect = videoRect?.result?.value;
    let clip = undefined;
    if (rect && rect.width > 100 && rect.height > 100) {
      clip = {
        x: Math.max(0, rect.x),
        y: Math.max(0, rect.y),
        width: rect.width,
        height: rect.height,
        scale: 1
      };
    }

    let shot = await send('Page.captureScreenshot', {
      format: 'png',
      clip
    });
    save(`tiktok2_frame_${i}_${t}s.png`, shot.data);
  }

  try { chromeProc.kill(); } catch (e) {}
  process.exit(0);
}

captureNewTikTok().catch(console.error);
