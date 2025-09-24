import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { parse } from 'node-html-parser';
import child_process from 'child_process';

const WWW = path.resolve('www');
const TARGET = 'audio/main.mp3';
function* walk(d){ for(const e of fs.readdirSync(d,{withFileTypes:true})){ const p=path.join(d,e.name); if(e.isDirectory()) yield* walk(p); else yield p; } }
function htmlToText(html){ const root=parse(html); const nodes=root.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li'); return nodes.map(n=>n.text.trim()).filter(Boolean).join('\n'); }
function sh(cmd){ return child_process.execSync(cmd, {stdio:'inherit', shell:true}); }
async function gen(){
  const files=[...walk(path.join(WWW,'content'))].filter(p=>p.endsWith('index.orig.html'));
  for(const f of files){
    const txt = htmlToText(fs.readFileSync(f,'utf-8'));
    if(!txt.trim()) continue;
    const out = path.join(path.dirname(f), TARGET);
    const wav = out.replace(/\.mp3$/, '.wav'); const t = out.replace(/\.mp3$/, '.txt');
    fs.writeFileSync(t, txt);
    try{ sh(`espeak-ng -v sa -f "${t}" -s 140 -w "${wav}"`); sh(`ffmpeg -y -i "${wav}" -codec:a libmp3lame -b:a 192k "${out}"`); } finally { try{fs.unlinkSync(wav)}catch{}; try{fs.unlinkSync(t)}catch{}; }
    console.log('Generated', path.relative(WWW,out));
  }
}
gen();