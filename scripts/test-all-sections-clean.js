const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testAllSections() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-clean-' + Date.now();
  const port = 9269;
  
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
  
  await new Promise(r => ws.onopen = r);
  console.log('Connected to CDP');
  
  // Wait for initial page hydration and dismiss splash screen
  console.log('Waiting for page hydration & dismissing splash curtain...');
  for (let i = 0; i < 30; i++) {
    await send('Runtime.evaluate', {
      expression: `
        (() => {
          const btns = Array.from(document.querySelectorAll('button'));
          const scrollBtn = btns.find(b => b.textContent && b.textContent.includes('SCROLL DOWN TO ENTER'));
          if (scrollBtn) scrollBtn.click();
          window.dispatchEvent(new WheelEvent('wheel', { deltaY: 500, bubbles: true }));
        })()
      `
    });
    await new Promise(r => setTimeout(r, 1000));
    const splashGone = await send('Runtime.evaluate', {
      expression: `!document.body.innerText.includes('SCROLL DOWN TO ENTER') && !!document.getElementById('hero')`,
      returnByValue: true
    });
    if (splashGone?.result?.value) {
      console.log('Splash screen successfully dismissed and Main Portfolio mounted!');
      break;
    }
  }
  await new Promise(r => setTimeout(r, 1500));

  const artifactDir = '/Users/dwicompany/.gemini/antigravity/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';
  const artifactDirAlt = '/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';
  try { fs.mkdirSync(artifactDir, { recursive: true }); } catch {}
  try { fs.mkdirSync(artifactDirAlt, { recursive: true }); } catch {}

  // Set scroll behavior to auto for deterministic testing
  await send('Runtime.evaluate', {
    expression: `
      document.documentElement.style.scrollBehavior = 'auto';
      document.body.style.scrollBehavior = 'auto';
    `
  });

  const saveScreenshot = (name, data) => {
    fs.writeFileSync(path.join(artifactDir, name), Buffer.from(data, 'base64'));
    try { fs.writeFileSync(path.join(artifactDirAlt, name), Buffer.from(data, 'base64')); } catch {}
  };

  // 1. HERO SECTION
  console.log('Testing 1. Hero Section...');
  await send('Runtime.evaluate', {
    expression: `
      const hero = document.getElementById('hero');
      if (hero) hero.scrollIntoView({ behavior: 'instant', block: 'start' });
      else window.scrollTo(0, 0);
    `
  });
  await new Promise(r => setTimeout(r, 800));
  const heroShot = await send('Page.captureScreenshot', { format: 'png' });
  saveScreenshot('01_hero_badge_interaction.png', heroShot.data);
  console.log('Saved 01_hero_badge_interaction.png');
  
  // 2. ABOUT SECTION
  console.log('Testing 2. About Section...');
  await send('Runtime.evaluate', {
    expression: `
      const about = document.getElementById('about');
      if (about) about.scrollIntoView({ behavior: 'instant', block: 'start' });
    `
  });
  await new Promise(r => setTimeout(r, 800));
  const aboutShot = await send('Page.captureScreenshot', { format: 'png' });
  saveScreenshot('02_about_uv_forensic.png', aboutShot.data);
  console.log('Saved 02_about_uv_forensic.png');

  // 3. SKILLS SECTION
  console.log('Testing 3. Skills Section...');
  await send('Runtime.evaluate', {
    expression: `
      const skills = document.getElementById('skills');
      if (skills) skills.scrollIntoView({ behavior: 'instant', block: 'start' });
    `
  });
  await new Promise(r => setTimeout(r, 800));
  const skillsShot = await send('Page.captureScreenshot', { format: 'png' });
  saveScreenshot('03_skills_eurorack_hardware.png', skillsShot.data);
  console.log('Saved 03_skills_eurorack_hardware.png');

  // 4. PROJECTS SECTION
  console.log('Testing 4. Projects Section...');
  await send('Runtime.evaluate', {
    expression: `
      const projects = document.getElementById('projects');
      if (projects) projects.scrollIntoView({ behavior: 'instant', block: 'start' });
    `
  });
  await new Promise(r => setTimeout(r, 800));
  const projectsShot = await send('Page.captureScreenshot', { format: 'png' });
  saveScreenshot('04_projects_os_workstation.png', projectsShot.data);
  console.log('Saved 04_projects_os_workstation.png');

  // 5. EXPERIENCE SECTION
  console.log('Testing 5. Experience Section...');
  await send('Runtime.evaluate', {
    expression: `
      const exp = document.getElementById('experience');
      if (exp) exp.scrollIntoView({ behavior: 'instant', block: 'start' });
    `
  });
  await new Promise(r => setTimeout(r, 800));
  const expShot = await send('Page.captureScreenshot', { format: 'png' });
  saveScreenshot('05_experience_flight_radar_hud.png', expShot.data);
  console.log('Saved 05_experience_flight_radar_hud.png');

  // 6. CONTACT & FOOTER SECTION
  console.log('Testing 6. Contact & Footer Section...');
  await send('Runtime.evaluate', {
    expression: `
      const contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'instant', block: 'start' });
    `
  });
  await new Promise(r => setTimeout(r, 800));
  const contactShot = await send('Page.captureScreenshot', { format: 'png' });
  saveScreenshot('06_contact_hex_cassette_footer.png', contactShot.data);
  console.log('Saved 06_contact_hex_cassette_footer.png');

  console.log('All 6 clean screenshots successfully captured!');
  process.exit(0);
}

testAllSections().catch(err => {
  console.error(err);
  process.exit(1);
});
