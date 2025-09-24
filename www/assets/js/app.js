// SAFE Preferences wrapper (works in browser and native)
const Prefs = {
  async get(key){
    try{
      if (window?.Capacitor?.Plugins?.Preferences) {
        const res = await window.Capacitor.Plugins.Preferences.get({ key });
        return res?.value ?? null;
      }
    }catch(e){}
    try{ return localStorage.getItem(key); }catch(e){ return null; }
  },
  async set(key, value){
    try{
      if (window?.Capacitor?.Plugins?.Preferences) {
        return await window.Capacitor.Plugins.Preferences.set({ key, value });
      }
    }catch(e){}
    try{ localStorage.setItem(key, value); }catch(e){}
  }
};

const elApp = document.getElementById('app');

async function loadPage(file){
  try{
    const r = await fetch('pages/' + file, { cache: 'no-cache' });
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return await r.text();
  }catch(e){
    return `<section class="card"><h2>Page not found</h2><p>Missing: ${file}</p></section>`;
  }
}

async function router(){
  const hash = location.hash || '#/home';
  if(hash.startsWith('#/pages/')){
    const pg = hash.split('/')[2];
    const file = pg + '.html';
    const html = await loadPage(file);
    elApp.innerHTML = html;
    if(location.hash === '#/pages/niyam-wheel' && window.NiyamWheel){ window.NiyamWheel.init(Prefs); }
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
window.addEventListener('DOMContentLoaded', router);

// simple export for other modules
window.Jinvibe = { Prefs };