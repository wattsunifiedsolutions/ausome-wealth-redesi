import { readFileSync, writeFileSync } from "node:fs";

// 1. Extract <main ...> ... </main> from published HTML
const pub = readFileSync("/tmp/cr-published.html", "utf8");
const mainStart = pub.indexOf('<main id="main"');
const mainEnd = pub.indexOf('</main>', mainStart) + '</main>'.length;
let main = pub.slice(mainStart, mainEnd);
main = main.replace(/<div class="dra-motion-page"><div>/g, '').replace(/<\/div><\/div><!--\/\$-->/, '');
main = main.replace(/<div class="cr-page">\s*<\/div>/g, '');

// 2. Rewrite absolute URLs to relative
main = main.split('https://ausome-wealth-redesi.vibepreview.app').join('');
main = main.replace(/data-fico-gauge=""/g, 'data-fico-gauge');

// 3. (a) steps — published already has numbered Learn/Plan/Take Action; verify
if (!main.includes('How Our DIY Program Works')) throw new Error('steps heading missing');
if (!main.includes('cr-client-steps')) throw new Error('cr-client-steps missing');

// (b) Replace the ENTIRE .dra-conv-sec with a compact 2-link panel
const convStart = main.indexOf('<div class="dra-conv-sec">');
if (convStart === -1) throw new Error('dra-conv-sec not found');
let depth = 0, end = -1;
for (let i = convStart; i < main.length; i++) {
  if (main.startsWith('<div', i)) { depth++; i += 3; }
  else if (main.startsWith('</div>', i)) { depth--; if (depth === 0) { end = i + 6; break; } i += 5; }
}
if (end === -1) throw new Error('could not find end of dra-conv-sec');

const convPanel = [
'<div class="dra-conv-sec">',
'  <div class="dra-conv-card">',
'    <div class="dra-conv-grid dra-conv-two">',
'      <div class="dra-conv-diy">',
'        <h3 class="dra-conv-diy-title">Start DIY Kit for<br>$77/Mo</h3>',
'        <a class="dra-conv-diy-btn" href="/credit-repair.html">Get Started Now \u203A</a>',
'      </div>',
'      <div class="dra-conv-or-wrap" aria-hidden="true">',
'        <div class="dra-conv-or-badge">OR</div>',
'      </div>',
'      <div class="dra-conv-dfy">',
'        <h3 class="dra-conv-dfy-title">Prefer We Handle<br>It All For You?</h3>',
'        <a class="dra-conv-dfy-btn" href="/full-service-credit-repair.html">I Will Pay More To Have It Done For Me \u203A</a>',
'      </div>',
'    </div>',
'  </div>',
'</div>'
].join('\n');

main = main.slice(0, convStart) + convPanel + main.slice(end);

// 4. Compact panel CSS appended to existing inline style block
const convCss = '\n/* compact choice panel overrides */\n.dra-conv-sec{margin:18px auto 0;max-width:900px;padding:0 16px}\n.dra-conv-card{background:#F8F3EA;border:1px solid rgba(184,155,94,.35);border-radius:16px;padding:24px}\n.dra-conv-grid.dra-conv-two{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px}\n.dra-conv-diy,.dra-conv-dfy{text-align:center}\n.dra-conv-diy-title,.dra-conv-dfy-title{font-family:\'Noto Serif Display\',Georgia,serif;color:#001B3D;font-size:24px;margin:0 0 14px;line-height:1.25}\n.dra-conv-diy-btn,.dra-conv-dfy-btn{display:inline-block;padding:12px 26px;border-radius:999px;font-weight:700;text-decoration:none;font-size:15px}\n.dra-conv-diy-btn{background:#D6B783;color:#001B3D}\n.dra-conv-diy-btn:hover{background:#001B3D;color:#fff}\n.dra-conv-dfy-btn{background:#001B3D;color:#fff}\n.dra-conv-dfy-btn:hover{background:#D6B783;color:#001B3D}\n.dra-conv-or-badge{width:44px;height:44px;border-radius:50%;border:1px solid rgba(184,155,94,.5);display:flex;align-items:center;justify-content:center;color:#001B3D;font-weight:700;background:#fff;margin:0 auto}\n@media (max-width:760px){.dra-conv-grid.dra-conv-two{grid-template-columns:1fr}.dra-conv-or-wrap{order:2}.dra-conv-dfy{order:3}}\n';

const styleEnd = main.indexOf('</style>');
if (styleEnd === -1) throw new Error('style block not found in extracted main');
main = main.slice(0, styleEnd) + convCss + main.slice(styleEnd);

// 5. Replace credit-resources entry using JSON.stringify for the html value
const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");
const key = '"credit-resources": {';
const crStart = s.indexOf(key);
if (crStart === -1) throw new Error('key not found');
const endIdx = s.indexOf("\n  },", crStart);
if (endIdx === -1) throw new Error('entry end not found');
const entry = s.slice(crStart, endIdx);
const titleMatch = entry.match(/title:\s*("[^"]*"|'[^']*')/);
const title = titleMatch ? titleMatch[1] : JSON.stringify("Credit Services | DRA Tax & Financial Solutions");
const newEntry = '"credit-resources": {\n    title: ' + title + ',\n    html: ' + JSON.stringify(main) + '\n  }';
s = s.slice(0, crStart) + newEntry + s.slice(endIdx + "\n  }".length - 1);
writeFileSync(file, s, "utf8");

// 6. Verify
const out = readFileSync(file, "utf8");
const block = out.slice(out.indexOf(key), out.indexOf("\n  },", out.indexOf(key)) + 5);
console.log("escaped newlines present:", block.includes("\\n"));
console.log("steps heading:", block.includes("How Our DIY Program Works"));
console.log("conv two:", block.includes("dra-conv-two"));
console.log("gauge col removed:", block.includes("dra-conv-gauge-col") === false);
console.log("icons removed:", block.includes("draClipGrad") === false);
console.log("founder:", block.includes("cr-founder"));
console.log("strip items:", (block.match(/cr-strip-item/g) || []).length);
console.log("done");
