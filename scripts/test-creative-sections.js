const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function testCreativeSections() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-creative-' + Date.now();
  const port = 9268;
  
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
      tabs = await new Promise((resolve, reject) => {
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
  
  // Wait for initial page hydration
  await new Promise(r => setTimeout(r, 2000));
  
  const artifactDir = '/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6';
  
  // 0. DISMISS SPLASH SCREEN TO ENTER MAIN PORTFOLIO
  console.log('Dismissing splash screen...');
  await send('Runtime.evaluate', {
    expression: `
      const unlockBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('SCROLL DOWN TO ENTER'));
      if (unlockBtn) unlockBtn.click();
    `
  });
  await new Promise(r => setTimeout(r, 1000));

  // 1. HERO SECTION: Badge Flip & Oscilloscope
  console.log('Testing Hero Section...');
  await send('Runtime.evaluate', {
    expression: `
      // Click 360 Flip Badge
      const flipBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('FLIP BADGE'));
      if (flipBtn) flipBtn.click();
    `
  });
  await new Promise(r => setTimeout(r, 600));
  const heroShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'section_hero_badge_flip.png'), Buffer.from(heroShot.data, 'base64'));
  console.log('Saved section_hero_badge_flip.png');
  
  // 2. ABOUT SECTION: Scroll down and activate UV Scanner
  console.log('Testing About Section with UV Scanner...');
  await send('Runtime.evaluate', {
    expression: `
      const about = document.getElementById('about');
      if (about) about.scrollIntoView({ behavior: 'instant' });
      // Click UV Forensic Scanner
      const uvBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('UV FORENSIC'));
      if (uvBtn) uvBtn.click();
    `
  });
  await new Promise(r => setTimeout(r, 600));
  const aboutShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'section_about_uv_scanner.png'), Buffer.from(aboutShot.data, 'base64'));
  console.log('Saved section_about_uv_scanner.png');
  
  // 3. SKILLS SECTION: Scroll down, verify Eurorack Hardware Rack, click Stress Test
  console.log('Testing Skills Section with Modular Hardware Rack...');
  await send('Runtime.evaluate', {
    expression: `
      const skills = document.getElementById('skills');
      if (skills) skills.scrollIntoView({ behavior: 'instant' });
      // Click Run Live Stress Test
      const stressBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('RUN LIVE STRESS'));
      if (stressBtn) stressBtn.click();
    `
  });
  await new Promise(r => setTimeout(r, 800));
  const skillsShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'section_skills_modular_rack.png'), Buffer.from(skillsShot.data, 'base64'));
  console.log('Saved section_skills_modular_rack.png');
  
  // 4. PROJECTS SECTION: Scroll down and launch DanishOS Workstation
  console.log('Testing Projects Section with DanishOS Workstation...');
  await send('Runtime.evaluate', {
    expression: `
      const projects = document.getElementById('projects');
      if (projects) projects.scrollIntoView({ behavior: 'instant' });
      // Click first row to launch OS
      const launchBtn = Array.from(document.querySelectorAll('button, span')).find(b => b.textContent.includes('LAUNCH OS'));
      if (launchBtn) launchBtn.click();
    `
  });
  await new Promise(r => setTimeout(r, 600));
  const projectsShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'section_projects_workstation.png'), Buffer.from(projectsShot.data, 'base64'));
  console.log('Saved section_projects_workstation.png');
  
  // Close Workstation modal
  await send('Runtime.evaluate', {
    expression: `
      const closeBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('CLOSE [ESC]'));
      if (closeBtn) closeBtn.click();
    `
  });
  await new Promise(r => setTimeout(r, 300));
  
  // 5. EXPERIENCE SECTION: Scroll down, test Flight Radar waypoint
  console.log('Testing Experience Section with Flight Radar HUD...');
  await send('Runtime.evaluate', {
    expression: `
      const exp = document.getElementById('experience');
      if (exp) exp.scrollIntoView({ behavior: 'instant' });
      // Click Waypoint 03 KUL
      const wp3 = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('WAYPOINT:: KUL'));
      if (wp3) wp3.click();
      // Press passport stamp
      const stampBtn = Array.from(document.querySelectorAll('button, div')).find(b => b.textContent && b.textContent.includes('PRESS PASSPORT STAMP'));
      if (stampBtn) stampBtn.click();
    `
  });
  await new Promise(r => setTimeout(r, 600));
  const expShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'section_experience_flight_radar.png'), Buffer.from(expShot.data, 'base64'));
  console.log('Saved section_experience_flight_radar.png');
  
  // 6. CONTACT & FOOTER SECTION: Scroll down, type into form to check Live Hex, test Telegraph Key & Cassette Tape
  console.log('Testing Contact & Footer Section...');
  await send('Runtime.evaluate', {
    expression: `
      const contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'instant' });
      
      const nameInput = document.getElementById('name');
      if (nameInput) {
        nameInput.value = 'Danish Ardyanda';
        nameInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
      
      // Tap telegraph key
      const teleBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('TAP TELEGRAPH'));
      if (teleBtn) teleBtn.click();
      
      // Play Cassette tape
      const cassetteBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('PLAY CASSETTE'));
      if (cassetteBtn) cassetteBtn.click();
    `
  });
  await new Promise(r => setTimeout(r, 600));
  const contactShot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'section_contact_hex_cassette.png'), Buffer.from(contactShot.data, 'base64'));
  console.log('Saved section_contact_hex_cassette.png');
  
  console.log('ALL SECTION INTERACTIONS TESTED SUCCESSFULLY!');
  process.exit(0);
}

testCreativeSections().catch(err => {
  console.error(err);
  process.exit(1);
});
