// Niyam Wheel (no external imports; uses window.Jinvibe.Prefs or localStorage fallback)
function polarToXY(cx, cy, r, ang){ return [cx + r*Math.cos(ang), cy + r*Math.sin(ang)]; }
function arcPath(cx, cy, r, a0, a1){ const [x0,y0]=polarToXY(cx,cy,r,a0), [x1,y1]=polarToXY(cx,cy,r,a1); const large=(a1-a0)>Math.PI?1:0; return `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} Z`; }
function setRotation(svg,deg){ svg.style.transform = `rotate(${deg}deg)`; }
function pickIndex(items,deg){ const n=items.length, slice=360/n; let rot=((deg%360)+360)%360; return Math.floor((n-(rot/slice)+0.5))%n; }

function getPrefs(){
  return (window.Jinvibe && window.Jinvibe.Prefs) ? window.Jinvibe.Prefs : {
    async get(key){ try{ return localStorage.getItem(key); }catch(e){ return null; } },
    async set(key,val){ try{ localStorage.setItem(key,val); }catch(e){} }
  };
}

export async function init(){
  const Prefs = getPrefs();
  const svg=document.getElementById('niyamWheel'), btn=document.getElementById('spinBtn'), out=document.getElementById('niyamResult');
  if(!svg) return;
  const items = await fetch('content/niyam/niyam.json').then(r=>r.json()).then(d=>d.items||[]);
  const cx=250,cy=250,r=220,n=items.length,slice=(Math.PI*2)/n; svg.innerHTML='';
  for(let i=0;i<n;i++){ const a0=-Math.PI/2+i*slice, a1=a0+slice;
    const p=document.createElementNS('http://www.w3.org/2000/svg','path'); p.setAttribute('d',arcPath(cx,cy,r,a0,a1));
    p.setAttribute('fill',i%2?'#f6faf8':'#eaf5f1'); p.setAttribute('stroke','#c8e7dc'); p.setAttribute('stroke-width','1'); svg.appendChild(p);
    const mid=a0+slice/2; const [tx,ty]=polarToXY(cx,cy,r*0.68,mid);
    const t=document.createElementNS('http://www.w3.org/2000/svg','text'); t.setAttribute('x',tx); t.setAttribute('y',ty); t.setAttribute('text-anchor','middle'); t.setAttribute('dominant-baseline','middle'); t.setAttribute('font-size','14'); t.setAttribute('fill','#0a7b62'); t.textContent=`${items[i].emoji||''} ${items[i].label}`; svg.appendChild(t);
  }
  const today=new Date().toISOString().slice(0,10);
  try{
    const raw = await Prefs.get('niyam_pick_v1');
    const saved = raw ? JSON.parse(raw) : null;
    if(saved?.date===today){ setRotation(svg, saved.deg); out.innerHTML = `<div class='card'><h3>Today’s Niyam</h3><p>${items[saved.index].emoji||''} <strong>${items[saved.index].label}</strong></p><p>${items[saved.index].desc||''}</p></div>`; }
  }catch(_){}
  let spinning=false;
  function spin(){
    if(spinning) return; spinning=true;
    const current=parseFloat((svg.style.transform||'rotate(0deg)').match(/-?\d+\.?\d*/)?.[0])||0;
    const turns=4+Math.floor(Math.random()*3), target=Math.floor(Math.random()*items.length), sliceDeg=360/items.length;
    const final=turns*360 + (items.length - target)*sliceDeg; const delta=final-current; const dur=2400+Math.random()*600;
    const start=performance.now(); const ease=t=>1-Math.pow(1-t,3);
    function anim(t){ const p=Math.min(1,(t-start)/dur), deg=current+delta*ease(p); setRotation(svg,deg);
      if(p<1) requestAnimationFrame(anim); else { spinning=false; const idx=pickIndex(items,deg); out.innerHTML=`<div class='card'><h3>Today’s Niyam</h3><p>${items[idx].emoji||''} <strong>${items[idx].label}</strong></p><p>${items[idx].desc||''}</p></div>`; Prefs.set('niyam_pick_v1', JSON.stringify({date:today,index:idx,deg})); } }
    requestAnimationFrame(anim);
  }
  svg.addEventListener('click', spin); btn?.addEventListener('click', spin);
}

// Expose global for router
window.NiyamWheel = { init };