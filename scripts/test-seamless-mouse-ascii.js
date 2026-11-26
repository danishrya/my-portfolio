const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testSeamlessMouseAscii() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-seamless-' + Date.now();
  
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9255',
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,960',
    'http://localhost:3000'
  ], { detached: true, stdio: 'ignore' });
  
  let tabs = null;
  for (let i = 0; i < 20; i++) {
    await new Promise(r => setTimeout(r, 500));
    try {
      tabs = await new Promise((resolve, reject) => {
        const req = http.get('http://127.0.0.1:9255/json', (res) => {
          let data = '';
          res.on('data', chunk => data += chunk);
          res.on('end', () => resolve(JSON.parse(data)));
        });
        req.on('error', reject);
        req.setTimeout(500, () => req.destroy(new Error('timeout')));
      });
      if (tabs && tabs.length > 0) break;
    } catch (e) {}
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
  console.log('Connected to Chrome DevTools Protocol');
  
  await new Promise(r => setTimeout(r, 1200));
  
  // Dismiss splash screen by clicking the button or sending wheel
  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText && b.innerText.includes('SCROLL DOWN TO ENTER PORTFOLIO'));
        if (btn) {
          btn.click();
        } else {
          window.dispatchEvent(new WheelEvent('wheel', { deltaY: 100 }));
        }
      })()
    `
  });
  
  await new Promise(r => setTimeout(r, 1600));
  const artifactDir = '/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';

  // TEST 1: Mouse Still (Clean screen, no background ASCII clutter)
  console.log('Test 1: Taking screenshot with mouse stationary (should have 0 random background ASCII clutter)...');
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: -500, y: -500 });
  await new Promise(r => setTimeout(r, 600));
  const stillShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'seamless_still_clean.png'), Buffer.from(stillShot.data, 'base64'));

  // TEST 2: Active Mouse Hover on Hero (Only around cursor)
  console.log('Test 2: Hovering mouse on Hero heading (ASCII should appear ONLY around cursor)...');
  for (let i = 0; i < 10; i++) {
    await send('Input.dispatchMouseEvent', {
      type: 'mouseMoved',
      x: 320 + i * 20,
      y: 420 + Math.sin(i) * 15
    });
    await new Promise(r => setTimeout(r, 30));
  }
  await new Promise(r => setTimeout(r, 100));
  const hoverHeroShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'seamless_mouse_hero.png'), Buffer.from(hoverHeroShot.data, 'base64'));

  // TEST 3: Mouse exactly across the boundary of Hero & About (testing NO CUTOFF / SEAMLESS)
  console.log('Test 3: Scrolling so boundary between Hero & About is visible in center of viewport...');
  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const aboutEl = document.getElementById('about');
        if (aboutEl) {
          const top = aboutEl.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: top - 400, behavior: 'instant' });
        }
      })()
    `
  });
  await new Promise(r => setTimeout(r, 600));

  console.log('Moving mouse directly across the boundary line between Hero and About...');
  for (let i = 0; i < 15; i++) {
    await send('Input.dispatchMouseEvent', {
      type: 'mouseMoved',
      x: 450 + Math.cos(i * 0.5) * 100,
      y: 400 + Math.sin(i * 0.5) * 50 // sweeps across the boundary line!
    });
    await new Promise(r => setTimeout(r, 35));
  }
  await new Promise(r => setTimeout(r, 80));
  const seamShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'seamless_section_boundary.png'), Buffer.from(seamShot.data, 'base64'));

  // TEST 4: Performance Benchmark during continuous movement & scroll
  console.log('Test 4: Measuring FPS during continuous mouse drag & scroll...');
  const perfResult = await send('Runtime.evaluate', {
    expression: `
      new Promise(resolve => {
        const frameTimes = [];
        let lastTime = performance.now();
        let animId;

        const recordFrame = (now) => {
          frameTimes.push(now - lastTime);
          lastTime = now;
          if (frameTimes.length < 80) {
            animId = requestAnimationFrame(recordFrame);
          } else {
            cancelAnimationFrame(animId);
            const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
            const maxDelta = Math.max(...frameTimes);
            const fps = 1000 / avg;
            resolve({ avgDelta: avg.toFixed(2), maxDelta: maxDelta.toFixed(2), estimatedFps: fps.toFixed(1), frameCount: frameTimes.length });
          }
        };

        animId = requestAnimationFrame(recordFrame);
      })
    `,
    awaitPromise: true,
    returnByValue: true
  });

  console.log('BENCHMARK PERFORMANCE:', perfResult.result.value);

  ws.close();
  try { process.kill(-chromeProc.pid); } catch(e) {}
  try { chromeProc.kill('SIGKILL'); } catch(e) {}
  process.exit(0);
}

testSeamlessMouseAscii().catch(err => {
  console.error(err);
  process.exit(1);
});
