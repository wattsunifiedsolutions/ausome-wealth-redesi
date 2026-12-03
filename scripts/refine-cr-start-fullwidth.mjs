import fs from 'fs';

fs.copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-cr-start-fw.bak');

const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');

// In the TS file, newlines are literal \n (backslash-n), so we use \\n in JS to match them
const n = '\\n';

// Build the old CSS block exactly as it appears in the file (literal \n between rules)
const oldCss = [
'#main.credit-services .cr-start{background:#f5f0e8;padding:clamp(36px,5vw,56px) clamp(20px,4vw,48px);text-align:center}',
'#main.credit-services .cr-start-inner{max-width:1100px;margin:0 auto}',
'#main.credit-services .cr-start-head{display:flex;align-items:center;justify-content:center;gap:clamp(12px,2vw,24px);margin:0 0 10px}',
'#main.credit-services .cr-start-head::before,#main.credit-services .cr-start-head::after{content:"";flex:0 0 clamp(30px,6vw,80px);height:1px;background:#d6c08f}',
'#main.credit-services .cr-start-head h2{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(28px,3.4vw,40px);line-height:1.1;color:#00183d;margin:0;white-space:nowrap}',
'#main.credit-services .cr-start-sub{font-family:Montserrat,Arial,sans-serif;font-size:clamp(14px,1.2vw,16px);color:#3a4a5a;margin:0 0 clamp(24px,3vw,36px)}',
'#main.credit-services .cr-start-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(14px,1.8vw,22px)}',
'#main.credit-services .cr-start-card{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:clamp(22px,2.4vw,30px) clamp(16px,1.8vw,24px);background:#06162a;border:1px solid rgba(214,183,131,.5);border-radius:14px;text-decoration:none;color:#fff;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}',
'#main.credit-services .cr-start-card:hover{transform:translateY(-3px);box-shadow:0 12px 28px rgba(0,12,30,.18);border-color:#d6b783}',
'#main.credit-services .cr-start-card:focus-visible{outline:2px solid #d6b783;outline-offset:3px}',
'#main.credit-services .cr-start-icon{display:flex;align-items:center;justify-content:center;width:42px;height:42px;color:#d6b783;margin-bottom:4px}',
'#main.credit-services .cr-start-icon svg{width:100%;height:100%;display:block}',
'#main.credit-services .cr-start-card h3{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(17px,1.5vw,21px);line-height:1.2;color:#fff;margin:0}',
'#main.credit-services .cr-start-card p{font-family:Montserrat,Arial,sans-serif;font-size:13px;line-height:1.45;color:#cdd8e6;margin:0}',
'@media(max-width:991px){#main.credit-services .cr-start-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}',
'@media(max-width:560px){#main.credit-services .cr-start-grid{grid-template-columns:1fr}#main.credit-services .cr-start-head h2{white-space:normal}}',
].join(n);

const newCss = [
'#main.credit-services .cr-start{background:#f5f0e8;width:100%;max-width:none;margin:0;padding:clamp(30px,4vw,48px) 3%;text-align:center;box-sizing:border-box}',
'#main.credit-services .cr-start-inner{width:100%;max-width:none;margin:0}',
'#main.credit-services .cr-start-head{display:flex;align-items:center;justify-content:center;gap:clamp(14px,3vw,40px);margin:0 0 10px;width:100%}',
'#main.credit-services .cr-start-head::before,#main.credit-services .cr-start-head::after{content:"";flex:1 1 auto;height:1px;background:#d6c08f;max-width:none}',
'#main.credit-services .cr-start-head h2{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(28px,3.4vw,40px);line-height:1.1;color:#00183d;margin:0;white-space:nowrap;flex:0 0 auto}',
'#main.credit-services .cr-start-sub{font-family:Montserrat,Arial,sans-serif;font-size:clamp(14px,1.2vw,16px);color:#3a4a5a;margin:0 0 clamp(20px,2.5vw,30px)}',
'#main.credit-services .cr-start-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(10px,1.2vw,16px);width:100%;max-width:none;margin:0}',
'#main.credit-services .cr-start-card{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:clamp(18px,2vw,26px) clamp(14px,1.4vw,22px);background:#06162a;border:1px solid rgba(214,183,131,.5);border-radius:8px;text-decoration:none;color:#fff;transition:transform .2s ease,border-color .2s ease}',
'#main.credit-services .cr-start-card:hover{transform:translateY(-3px);border-color:#d6b783}',
'#main.credit-services .cr-start-card:focus-visible{outline:2px solid #d6b783;outline-offset:3px}',
'#main.credit-services .cr-start-icon{display:flex;align-items:center;justify-content:center;width:40px;height:40px;color:#d6b783;margin-bottom:2px}',
'#main.credit-services .cr-start-icon svg{width:100%;height:100%;display:block}',
'#main.credit-services .cr-start-card h3{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(16px,1.4vw,20px);line-height:1.2;color:#fff;margin:0}',
'#main.credit-services .cr-start-card p{font-family:Montserrat,Arial,sans-serif;font-size:12.5px;line-height:1.4;color:#cdd8e6;margin:0}',
'@media(max-width:991px){#main.credit-services .cr-start-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}',
'@media(max-width:560px){#main.credit-services .cr-start-grid{grid-template-columns:1fr}#main.credit-services .cr-start-head h2{white-space:normal}}',
].join(n);

if (!src.includes(oldCss)) {
  console.log('OLD CSS NOT FOUND — aborting, no changes');
  process.exit(1);
}

const out = src.replace(oldCss, newCss);
fs.writeFileSync('src/content/dra-pages.ts', out);

// Verify
console.log('replaced:', !out.includes(oldCss));
console.log('new cr-start-inner width:100%:', out.includes('.cr-start-inner{width:100%;max-width:none'));
console.log('old max-width:1100px gone:', !out.includes('.cr-start-inner{max-width:1100px'));
console.log('section padding 3%:', out.includes('padding:clamp(30px,4vw,48px) 3%'));
console.log('grid width:100%:', out.includes('.cr-start-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(10px,1.2vw,16px);width:100%'));
console.log('head hairlines flex:1 1 auto:', out.includes('.cr-start-head::before,#main.credit-services .cr-start-head::after{content:"";flex:1 1 auto'));
console.log('card border-radius:8px:', out.includes('.cr-start-card{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:clamp(18px,2vw,26px)'));