const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testFarlineInteraction() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-farline-interact-' + Date.now();
  const port = 9385;
  const targetUrl = 'https://farline.framer.website';
  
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

  await new Promise(r => setTimeout(r, 3000));

  // Inspect the CSS styles and structure of the hanging prints
  const analysis = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const prints = Array.from(document.querySelectorAll('a[href*="/work/"]'));
        const info = prints.map((el, i) => {
          const rect = el.getBoundingClientRect();
          const comp = window.getComputedStyle(el);
          const parentComp = window.getComputedStyle(el.parentElement);
          return {
            index: i,
            href: el.href,
            rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
            transform: comp.transform,
            parentTransform: parentComp.transform,
            parentPerspective: parentComp.perspective,
            className: el.className
          };
        });

        // Check if there is a canvas or SVG line
        const svgs = Array.from(document.querySelectorAll('svg')).map(s => ({
          d: Array.from(s.querySelectorAll('path')).map(p => p.getAttribute('d')),
          rect: s.getBoundingClientRect()
        }));

        return {
          printsCount: prints.length,
          printsInfo: info.slice(0, 5),
          svgs: svgs.slice(0, 3)
        };
      })()
    `,
    returnByValue: true
  });

  console.log('Analysis:', JSON.stringify(analysis?.result?.value, null, 2));

  // Now emulate wheel/scroll event to see how it moves along the line
  await send('Input.dispatchMouseEvent', {
    type: 'mouseWheel',
    x: 800,
    y: 500,
    deltaX: 0,
    deltaY: 500
  });
  await new Promise(r => setTimeout(r, 1000));
  let wheelShot = await send('Page.captureScreenshot', { format: 'png' });
  save('farline_after_wheel.png', wheelShot.data);

  // Now click on the 2nd print
  const clickTarget = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const el = document.querySelectorAll('a[href*="/work/"]')[1];
        if (el) {
          const rect = el.getBoundingClientRect();
          return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
        }
        return null;
      })()
    `,
    returnByValue: true
  });

  if (clickTarget?.result?.value) {
    const { x, y } = clickTarget.result.value;
    console.log('Clicking print at:', x, y);
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
    await new Promise(r => setTimeout(r, 1500));
    let clickShot = await send('Page.captureScreenshot', { format: 'png' });
    save('farline_after_click.png', clickShot.data);
  }

  try { chromeProc.kill(); } catch (e) {}
  process.exit(0);
}

testFarlineInteraction().catch(console.error);
