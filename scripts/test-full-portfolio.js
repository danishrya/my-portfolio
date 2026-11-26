const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testFullPortfolio() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-full-' + Date.now();
  
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9244',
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
        const req = http.get('http://127.0.0.1:9244/json', (res) => {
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
  
  // 1. Dismiss splash screen
  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent && b.textContent.includes('SCROLL DOWN'));
        if (btn) {
          btn.click();
          return 'Dismissed splash screen';
        }
        return 'Button not found';
      })()
    `
  });
  
  await new Promise(r => setTimeout(r, 1200));
  const artifactDir = '/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';

  const sections = [
    { id: 'hero', name: 'hero_ascii', mouseY: 500 },
    { id: 'about', name: 'about_ascii', mouseY: 400 },
    { id: 'skills', name: 'skills_ascii', mouseY: 450 },
    { id: 'projects', name: 'projects_ascii', mouseY: 400 },
    { id: 'experience', name: 'experience_ascii', mouseY: 400 },
    { id: 'contact', name: 'contact_footer_ascii', mouseY: 500 },
  ];

  for (const sec of sections) {
    console.log(`Navigating to section #${sec.id}...`);
    await send('Runtime.evaluate', {
      expression: `
        (() => {
          const el = document.getElementById('${sec.id}');
          if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
        })()
      `
    });
    await new Promise(r => setTimeout(r, 600));

    // Simulate mouse move over canvas to trigger glow & glyph mutation
    for (let i = 0; i < 8; i++) {
      await send('Input.dispatchMouseEvent', {
        type: 'mouseMoved',
        x: 400 + Math.cos(i * 0.8) * 150,
        y: sec.mouseY + Math.sin(i * 0.8) * 60
      });
      await new Promise(r => setTimeout(r, 30));
    }

    await new Promise(r => setTimeout(r, 400));
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    const filename = `portfolio_${sec.name}.png`;
    fs.writeFileSync(path.join(artifactDir, filename), Buffer.from(shot.data, 'base64'));
    console.log(`Saved screenshot: ${filename}`);
  }

  // Measure Scroll Smoothness & FPS benchmark
  console.log('Measuring scroll smoothness & frame intervals...');
  const perfBenchmark = await send('Runtime.evaluate', {
    expression: `
      new Promise(resolve => {
        const frameTimes = [];
        let lastTime = performance.now();
        let animId;

        const recordFrame = (now) => {
          frameTimes.push(now - lastTime);
          lastTime = now;
          if (frameTimes.length < 75) {
            animId = requestAnimationFrame(recordFrame);
          } else {
            cancelAnimationFrame(animId);
            const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
            const maxDelta = Math.max(...frameTimes);
            const fps = 1000 / avg;
            resolve({ avgDelta: avg.toFixed(2), maxDelta: maxDelta.toFixed(2), estimatedFps: fps.toFixed(1), frameCount: frameTimes.length });
          }
        };

        window.scrollTo({ top: 0, behavior: 'smooth' });
        animId = requestAnimationFrame(recordFrame);
      })
    `,
    awaitPromise: true,
    returnByValue: true
  });

  console.log('PERFORMANCE BENCHMARK RESULT:', perfBenchmark.result.value);

  ws.close();
  try { process.kill(-chromeProc.pid); } catch(e) {}
  try { chromeProc.kill('SIGKILL'); } catch(e) {}
  process.exit(0);
}

testFullPortfolio().catch(err => {
  console.error(err);
  process.exit(1);
});
