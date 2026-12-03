import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts.checkpoint-three-sec.bak','utf8');
const lines = src.split('\n');
// credit-resources html is on line 159 (idx 158)
const l = lines[158];
const m = l.match(/^(\s*html:\s*')(.*)(',\s*)$/);
if(!m){ console.log('NO MATCH on line 159'); console.log('line starts:', l.slice(0,40)); process.exit(1); }
const raw = m[2]; // the escaped string content (without surrounding quotes)
// Decode TS escapes
let decoded = raw.replace(/\\(.)/g, (mm, c) => {
  if(c==='n') return '\n';
  if(c==='t') return '\t';
  if(c==='\\') return '\\';
  if(c==="'") return "'";
  if(c==='"') return '"';
  if(c==='`') return '`';
  if(c==='r') return '\r';
  if(c==='/') return '/';
  return c;
});
fs.writeFileSync('/tmp/cr_decoded.txt', decoded);
console.log('decoded length:', decoded.length);
console.log('has dra-founder:', decoded.includes('dra-founder'));
console.log('has cr-founder:', decoded.includes('cr-founder'));
console.log('has cr-what:', decoded.includes('cr-what'));
console.log('has cr-steps:', decoded.includes('cr-steps'));
console.log('has cr-why:', decoded.includes('cr-why'));
console.log('has cr-resource:', decoded.includes('cr-resource'));
console.log('has cr-closing:', decoded.includes('cr-closing'));
console.log('has cr-client-band:', decoded.includes('cr-client-band'));
console.log('has cr-hero:', decoded.includes('cr-hero'));
console.log('has cr-options:', decoded.includes('cr-options'));
console.log('has cr-strip:', decoded.includes('cr-strip'));
