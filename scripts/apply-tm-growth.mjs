import fs from 'fs';
const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

// Read the HTML content from the data file
const tmHtmlContent = fs.readFileSync('/app/scripts/tm-html-content.html', 'utf8');

// Add the dra-gp CSS block before the last </div>
const gpCssBlock = `<style>.dra-gp-wrap{text-align:center;padding:0;background:transparent;border:0}.dra-gp-title{font-family:'Noto Serif Display',Georgia,serif;font-size:clamp(21px,2.4vw,30px);color:#0B192C;margin:0 0 18px;text-align:center;font-weight:700}.dra-gp-list{display:flex;flex-direction:column;gap:22px;position:relative;max-width:420px;margin:24px auto 0;padding:0}.dra-gp-list::before{content:"";position:absolute;left:15px;top:16px;bottom:28px;width:2px;background:rgba(184,146,74,0.45);z-index:0;pointer-events:none}.dra-gp-row{display:flex;flex-direction:row;align-items:flex-start;gap:16px;position:relative;z-index:1;background:transparent;border:none;box-shadow:none;padding:0}.dra-gp-badge{min-width:32px;width:32px;height:32px;border-radius:50%;background:#B8924A;color:#FFFFFF;font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;margin-top:2px;flex-shrink:0}.dra-gp-text{flex:1;text-align:left;min-width:0}.dra-gp-text h3{margin:0 0 4px 0;font-size:18px;color:#0B192C;font-weight:700;line-height:1.2}.dra-gp-text p{margin:0;font-size:14px;line-height:1.5;color:#475569}</style>`;

const lastDiv = tmHtmlContent.lastIndexOf('</div>');
const finalHtml = tmHtmlContent.slice(0, lastDiv) + gpCssBlock + '\n' + tmHtmlContent.slice(lastDiv);

// Escape for single-quoted TS string: escape backslashes, single quotes, and newlines
const escaped = finalHtml.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');

// Find the tax-mentorship entry (second occurrence)
const first = s.indexOf(`"tax-mentorship": {`);
const tmIdx = s.indexOf(`"tax-mentorship": {`, first + 1);
const htmlKey = `html: '`;
const hs = s.indexOf(htmlKey, tmIdx) + htmlKey.length;
const he = s.indexOf(`',`, hs);

// Replace the html value
s = s.slice(0, hs) + escaped + s.slice(he);

fs.writeFileSync(p, s);
console.log('Done. File length:', s.length);
console.log('Has dra-gp:', s.includes('dra-gp'));
console.log('Has Your Growth Path:', s.includes('Your Growth Path'));
console.log('Has tm-path:', s.includes('tm-path'));

// Verify no real newlines in the html value
const checkStart = s.indexOf("'", hs);
const checkEnd = s.indexOf("',", checkStart);
const checkVal = s.slice(checkStart + 1, checkEnd);
console.log('Has real newlines in TS string:', checkVal.includes('\n'));