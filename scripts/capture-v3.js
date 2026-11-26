const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function capture() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-deai-' + Date.now();
  const port = 9277;
  
  console.log('Spawning headless Chrome on port ' + port + '...');
  const chromeProc = spawn(chromePath, [
    '--headless',
    `--remote-debugging-port=${port}`,
    '--disable-gpu',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,960',
    'http://localhost:3000'
  ], { detached: true, stdio: 'ignore' });
  
  let tabs = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 400));
    try {
      tabs = await new Promise((resolve) => {
        http.get(`http://localhost:${port}/json`, (res) => {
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
  
  if (!tabs) {
    console.error('Could not connect to Chrome');
    process.exit(1);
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
  console.log('Connected to Chrome DevTools');

  await send('Page.enable');
  await send('Runtime.enable');

  const artifactDir = '/Users/dwicompany/.gemini/antigravity/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';
  const save = (name, data) => {
    fs.writeFileSync(path.join(artifactDir, name), Buffer.from(data, 'base64'));
    console.log('Saved', name);
  };

  // Wait for initial render
  await new Promise(r => setTimeout(r, 1500));

  // 1. HERO
  console.log('Capturing Hero...');
  await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 0)' });
  await new Promise(r => setTimeout(r, 800));
  let shot = await send('Page.captureScreenshot', { format: 'png' });
  save('v3_01_hero.png', shot.data);

  // 2. ABOUT
  console.log('Capturing About...');
  await send('Runtime.evaluate', {
    expression: "document.getElementById('about')?.scrollIntoView({ behavior: 'instant', block: 'start' })"
  });
  await new Promise(r => setTimeout(r, 800));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('v3_02_about.png', shot.data);

  // 3. SKILLS
  console.log('Capturing Skills...');
  await send('Runtime.evaluate', {
    expression: "document.getElementById('skills')?.scrollIntoView({ behavior: 'instant', block: 'start' })"
  });
  await new Promise(r => setTimeout(r, 800));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('v3_03_skills.png', shot.data);

  // 4. PROJECTS
  console.log('Capturing Projects...');
  await send('Runtime.evaluate', {
    expression: "document.getElementById('projects')?.scrollIntoView({ behavior: 'instant', block: 'start' })"
  });
  await new Promise(r => setTimeout(r, 800));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('v3_04_projects.png', shot.data);

  // 5. EXPERIENCE
  console.log('Capturing Experience...');
  await send('Runtime.evaluate', {
    expression: "document.getElementById('experience')?.scrollIntoView({ behavior: 'instant', block: 'start' })"
  });
  await new Promise(r => setTimeout(r, 800));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('v3_05_experience.png', shot.data);

  // 6. CONTACT
  console.log('Capturing Contact...');
  await send('Runtime.evaluate', {
    expression: "document.getElementById('contact')?.scrollIntoView({ behavior: 'instant', block: 'start' })"
  });
  await new Promise(r => setTimeout(r, 800));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('v3_06_contact.png', shot.data);

  // 7. MUSIC PAGE
  console.log('Navigating to /music...');
  await send('Page.navigate', { url: 'http://localhost:3000/music' });
  await new Promise(r => setTimeout(r, 2000));
  shot = await send('Page.captureScreenshot', { format: 'png' });
  save('v3_07_music_page.png', shot.data);

  console.log('All screenshots captured successfully!');
  chromeProc.kill();
  process.exit(0);
}

capture().catch(err => {
  console.error(err);
  process.exit(1);
});

