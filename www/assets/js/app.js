import { Preferences } from '@capacitor/preferences';

const elApp = document.getElementById('app');

async function router(){
  const hash = location.hash || '#/home';
  if(hash.startsWith('#/pages/')){
    const pg = hash.split('/')[2];
    const file = pg + '.html';
    const html = await fetch('pages/' + file).then(r=>r.text()).catch(()=>'<p>Page not found.</p>');
    elApp.innerHTML = html;
    if(location.hash === '#/pages/niyam-wheel' && window.NiyamWheel){ window.NiyamWheel.init(); }
    return;
  }
  // default home
  elApp.innerHTML = `
    <section class="home">
      <div class="card"><h3>Welcome to Jinvibe</h3><p>Bilingual Jain values, bhajans, puja & daily practices. Works offline.</p></div>
      <div class="card"><h3>Bhajans</h3><p>Explore samples at <a href="#/pages/bhajans">Bhajans</a>.</p></div>
      <div class="card"><h3>Values Chapter</h3><p>Read the <a href="#/pages/values">Jain Values chapter</a>.</p></div>
      <div class="card"><h3>Niyam Wheel</h3><p><a href="#/pages/niyam-wheel">Tap to select today’s niyam</a>.</p></div>
    </section>`;
}
window.addEventListener('hashchange', router);
router();

// Simple fetcher for bhajans index
async function fetchBhIndex(){
  const r = await fetch('content/bhajans/index.json');
  return await r.json();
}
window.fetchBhIndex = fetchBhIndex;