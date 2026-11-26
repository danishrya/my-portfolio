const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testFinal() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-tiktok-final-' + Date.now();
  const artifactDir = '/Users/dwicompany/.gemini/antigravity/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';

  console.log('Spawning Chrome on port 9239...');
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9239',
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,960',
    'http://localhost:3000'
  ], { detached: true, stdio: 'ignore' });

  let tabs = null;
  for (let i = 0; i < 20; i++) {
    await new Promise(r => setTimeout(r, 600));
    try {
      tabs = await new Promise((resolve, reject) => {
        const req = http.get('http://127.0.0.1:9239/json', (res) => {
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

  if (!tabs) {
    console.error('Could not connect to Chrome debugging port.');
    return;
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
  await send('Page.enable');
  await send('Runtime.enable');

  console.log('Page loaded, waiting for render...');
  await new Promise(r => setTimeout(r, 2000));

  // 1. Capture Hero
  const heroShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'v15_hero_lanyard_cosmic.png'), Buffer.from(heroShot.data, 'base64'));
  console.log('Saved v15_hero_lanyard_cosmic.png');

  // 2. Scroll to About
  await send('Runtime.evaluate', {
    expression: `document.getElementById('about').scrollIntoView({ behavior: 'instant', block: 'start' })`
  });
  await new Promise(r => setTimeout(r, 800));
  const aboutShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'v15_about_spotlight.png'), Buffer.from(aboutShot.data, 'base64'));
  console.log('Saved v15_about_spotlight.png');

  // 3. Scroll to Projects
  await send('Runtime.evaluate', {
    expression: `document.getElementById('projects').scrollIntoView({ behavior: 'instant', block: 'start' })`
  });
  await new Promise(r => setTimeout(r, 800));
  const projectsShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'v15_projects_filter.png'), Buffer.from(projectsShot.data, 'base64'));
  console.log('Saved v15_projects_filter.png');

  // 4. Scroll to Contact / Guestbook
  await send('Runtime.evaluate', {
    expression: `document.getElementById('contact').scrollIntoView({ behavior: 'instant', block: 'start' })`
  });
  await new Promise(r => setTimeout(r, 800));
  const contactShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'v15_contact_guestbook.png'), Buffer.from(contactShot.data, 'base64'));
  console.log('Saved v15_contact_guestbook.png');

  ws.close();
  try { process.kill(-chromeProc.pid); } catch (e) { try { chromeProc.kill(); } catch (e2) {} }
  console.log('All screenshots captured successfully!');
}

testFinal().catch(console.error);
