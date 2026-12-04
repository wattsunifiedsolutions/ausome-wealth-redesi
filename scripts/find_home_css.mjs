import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts','utf8');
const m = src.match(/index:\s*\{[\s\S]*?html:\s*'([\s\S]*?)',\s*\n\s*css:/);
if(!m){console.log('no match');process.exit(1);}
let raw = m[1];
let html = raw.replace(/\\n/g,'\n').replace(/\\'/g,"'").replace(/\\`/g,'`').replace(/\\\\/g,'\\');
fs.writeFileSync('/tmp/home_decoded.html',html);
const lines = html.split('\n');
lines.forEach((l,i)=>{
  if(/\.training|\.tm-text|\.tm-navy|\.resource-photo|\.resource-visual|\.resource-copy|\.resource-inner|\.resource-band/.test(l)){
    console.log((i+1)+': '+l.slice(0,320));
  }
});
