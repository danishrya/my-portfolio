const http = require('http');

async function main() {
  const { execSync } = require('child_process');
  
  // Launch Chrome with remote debugging
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const userDataDir = '/tmp/chrome-test-profile-' + Date.now();
  
  const cmd = `"${chromePath}" --headless --remote-debugging-port=9222 --disable-gpu --user-data-dir="${userDataDir}" --window-size=1440,960 http://localhost:3000 &`;
  execSync(cmd);
  
  // Wait for Chrome to boot
  await new Promise(r => setTimeout(r, 2000));
  
  // Fetch tabs list from debugging endpoint
  const tabs = await new Promise((resolve, reject) => {
    http.get('http://localhost:9222/json', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });
  
  const pageTab = tabs.find(t => t.type === 'page');
  if (!pageTab) {
    console.error('No page tab found');
    process.exit(1);
  }
  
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
  
  // Dismiss splash screen by evaluating click on enter button
  await send('Runtime.evaluate', {
    expression: `
      const btn = document.querySelector('footer button');
      if (btn) btn.click();
    `
  });
  
  // Wait for transition animation (800ms)
  await new Promise(r => setTimeout(r, 1200));
  
  // Capture Hero screenshot
  const heroShot = await send('Page.captureScreenshot');
  require('fs').writeFileSync('/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6/unlocked_hero.png', Buffer.from(heroShot.data, 'base64'));
  console.log('Saved unlocked_hero.png');

  // Scroll to About
  await send('Runtime.evaluate', { expression: `window.scrollTo(0, document.getElementById('about').offsetTop - 60)` });
  await new Promise(r => setTimeout(r, 600));
  const aboutShot = await send('Page.captureScreenshot');
  require('fs').writeFileSync('/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6/unlocked_about.png', Buffer.from(aboutShot.data, 'base64'));
  console.log('Saved unlocked_about.png');

  // Scroll to Skills
  await send('Runtime.evaluate', { expression: `window.scrollTo(0, document.getElementById('skills').offsetTop - 60)` });
  await new Promise(r => setTimeout(r, 600));
  const skillsShot = await send('Page.captureScreenshot');
  require('fs').writeFileSync('/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6/unlocked_skills.png', Buffer.from(skillsShot.data, 'base64'));
  console.log('Saved unlocked_skills.png');

  // Scroll to Projects
  await send('Runtime.evaluate', { expression: `window.scrollTo(0, document.getElementById('projects').offsetTop - 60)` });
  await new Promise(r => setTimeout(r, 600));
  const projectsShot = await send('Page.captureScreenshot');
  require('fs').writeFileSync('/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6/unlocked_projects.png', Buffer.from(projectsShot.data, 'base64'));
  console.log('Saved unlocked_projects.png');

  // Scroll to Experience
  await send('Runtime.evaluate', { expression: `window.scrollTo(0, document.getElementById('experience').offsetTop - 60)` });
  await new Promise(r => setTimeout(r, 600));
  const expShot = await send('Page.captureScreenshot');
  require('fs').writeFileSync('/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6/unlocked_experience.png', Buffer.from(expShot.data, 'base64'));
  console.log('Saved unlocked_experience.png');

  // Scroll to Contact
  await send('Runtime.evaluate', { expression: `window.scrollTo(0, document.getElementById('contact').offsetTop - 60)` });
  await new Promise(r => setTimeout(r, 600));
  const contactShot = await send('Page.captureScreenshot');
  require('fs').writeFileSync('/Users/dwicompany/.gemini/antigravity-ide/brain/b980ba19-c5b8-4de0-a704-c4a7f3269fa6/unlocked_contact.png', Buffer.from(contactShot.data, 'base64'));
  console.log('Saved unlocked_contact.png');

  ws.close();
  execSync('pkill -f "remote-debugging-port=9222" || true');
  console.log('All screenshots verified!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
