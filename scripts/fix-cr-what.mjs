import fs from 'fs';
const f = 'src/content/dra-pages.ts';
let src = fs.readFileSync(f, 'utf8');

// Locate the credit-resources html string
const keyIdx = src.indexOf('"credit-resources":');
const htmlMarker = src.indexOf('html:', keyIdx);
const qStart = src.indexOf("'", htmlMarker);
const qEnd = src.indexOf("',\n", qStart); // closing quote + ,\n
if (qStart < 0 || qEnd < 0) { console.error('cannot locate html string'); process.exit(1); }

let html = src.slice(qStart + 1, qEnd); // without surrounding quotes

// 1. Replace the cr-founder HTML block with the supplied cr-what markup
const fStart = html.indexOf('<section class="cr-founder"');
if (fStart < 0) { console.error('cr-founder section not found'); process.exit(1); }
const fEnd = html.indexOf('</section>', fStart) + '</section>'.length;
const oldBlock = html.slice(fStart, fEnd);

const newBlock = [
  '<section class="cr-what" aria-labelledby="dra-founder-heading">',
  '<div class="cr-what-portrait">',
  '<img src="https://vibe.filesafe.space/1795100135767119492/attachments/ee6da688-a4b3-4991-a962-90f5ec804078.png" alt="Deneshia Renee, Founder, DRA Tax &amp; Financial Solutions" loading="lazy" decoding="async">',
  '<div class="cr-what-nameplate"><strong>Deneshia Renee</strong><span>Founder, DRA Tax &amp; Financial Solutions</span></div>',
  '</div>',
  '<div class="cr-what-copy">',
  '<div class="cr-what-eyebrow"><span class="cr-what-eyebrow-text">WHAT WE DO</span><span class="cr-what-eyebrow-line"></span></div>',
  '<h2 id="dra-founder-heading">Credit guidance without judgment.</h2>',
  '<p class="cr-what-desc">I' + "\\'ll help you understand your credit and figure out where to start.</p>",
  '<div class="cr-what-signature-block">',
  '<span class="cr-what-sig" aria-hidden="true">Deneshia Renee</span>',
  '<span class="cr-what-sig-line"></span>',
  '<span class="cr-what-title" aria-hidden="true">FOUNDER, DRA TAX &amp; FINANCIAL SOLUTIONS</span>',
  '</div>',
  '</div>',
  '</section>'
].join('');

html = html.slice(0, fStart) + newBlock + html.slice(fEnd);

// 2. Replace the cr-founder CSS block with new cr-what override CSS
const cssStart = html.indexOf('.cr-founder{');
if (cssStart < 0) { console.error('cr-founder css not found'); process.exit(1); }
// The cr-founder CSS ends at the closing of the @media(max-width:760px){.cr-founder-inner...}} block
const mediaStart = html.indexOf('@media(max-width:760px){.cr-founder-inner', cssStart);
const mediaEnd = html.indexOf('}}', mediaStart) + 2;

const newCss = [
  '#main.credit-services .cr-what{display:grid;grid-template-columns:39% 61%;align-items:stretch;width:100%;max-width:none;margin:0;padding:0;background:#f3efe3}',
  '#main.credit-services .cr-what-portrait{position:relative;width:100%;height:100%;min-height:416px;overflow:hidden;border-radius:0;box-shadow:none;max-width:none}',
  '#main.credit-services .cr-what-portrait img{width:100%;height:100%;min-height:416px;object-fit:cover;object-position:center top;display:block}',
  '#main.credit-services .cr-what-nameplate{position:absolute;left:24px;bottom:24px;background:#f5f0e8;border-radius:10px;padding:14px 22px;box-shadow:0 8px 24px rgba(0,24,61,0.16);border:1px solid rgba(214,183,131,0.4);max-width:calc(100% - 48px)}',
  '#main.credit-services .cr-what-nameplate strong{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-size:22px;font-weight:700;line-height:1.2;color:#0b192e}',
  '#main.credit-services .cr-what-nameplate span{display:block;font-family:Montserrat,Arial,sans-serif;font-size:12px;font-weight:500;color:#2c3e55;margin-top:3px;letter-spacing:0.02em}',
  '#main.credit-services .cr-what-copy{display:flex;flex-direction:column;justify-content:center;padding:65px clamp(32px,5vw,72px);box-sizing:border-box}',
  '#main.credit-services .cr-what-eyebrow{display:flex;flex-direction:column;align-items:flex-start;margin-bottom:18px}',
  '#main.credit-services .cr-what-eyebrow-text{font-family:Montserrat,Arial,sans-serif;font-size:13px;font-weight:800;color:#ba9752;letter-spacing:0.18em;text-transform:uppercase;display:block}',
  '#main.credit-services .cr-what-eyebrow-line{display:block;width:44px;height:2px;background:#ba9752;margin-top:6px}',
  '#main.credit-services .cr-what-copy h2{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(36px,3.6vw,68px);line-height:1.05;font-weight:700;color:#0b192e;margin:0 0 16px;letter-spacing:-0.02em}',
  '#main.credit-services .cr-what-desc{font-family:Montserrat,Arial,sans-serif;font-size:clamp(16px,1.3vw,20px);line-height:1.6;color:#1c2d42;margin:0 0 28px;max-width:44ch}',
  '#main.credit-services .cr-what-signature-block{display:flex;flex-direction:column;align-items:flex-start}',
  '#main.credit-services .cr-what-sig{font-family:"Segoe Script","Brush Script MT",cursive;font-size:clamp(30px,3.2vw,44px);font-style:italic;line-height:1.1;color:#0b192e;margin:0 0 8px;display:inline-block}',
  '#main.credit-services .cr-what-sig-line{display:block;width:min(260px,100%);height:2px;background:#ba9752;margin-bottom:10px}',
  '#main.credit-services .cr-what-title{font-family:Montserrat,Arial,sans-serif;font-size:11.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#0b192e;margin:0}',
  '@media(max-width:760px){#main.credit-services .cr-what{grid-template-columns:1fr}#main.credit-services .cr-what-portrait,#main.credit-services .cr-what-portrait img{min-height:340px}#main.credit-services .cr-what-copy{padding:36px 24px}}'
].join('');

html = html.slice(0, cssStart) + newCss + html.slice(mediaEnd);

// Rebuild file — only escape single quotes in the NEW content, not the whole string
// (the existing html already has its quotes properly escaped)
const oldHtml = src.slice(qStart + 1, qEnd);
// Reconstruct: original prefix up to cr-founder block + new block + original suffix
const fStart2 = oldHtml.indexOf('<section class="cr-founder"');
const fEnd2 = oldHtml.indexOf('</section>', fStart2) + '</section>'.length;
const cssStart2 = oldHtml.indexOf('.cr-founder{');
const mediaStart2 = oldHtml.indexOf('@media(max-width:760px){.cr-founder-inner', cssStart2);
const mediaEnd2 = oldHtml.indexOf('}}', mediaStart2) + 2;

// Build new html from original with targeted replacements (no global quote-escaping)
let newHtml = oldHtml.slice(0, fStart2) + newBlock + oldHtml.slice(fEnd2);
// Now replace the CSS block: find it again in the rebuilt string
const cssStart3 = newHtml.indexOf('.cr-founder{');
const mediaStart3 = newHtml.indexOf('@media(max-width:760px){.cr-founder-inner', cssStart3);
const mediaEnd3 = newHtml.indexOf('}}', mediaStart3) + 2;
newHtml = newHtml.slice(0, cssStart3) + newCss + newHtml.slice(mediaEnd3);

src = src.slice(0, qStart + 1) + newHtml + src.slice(qEnd);
fs.writeFileSync(f, src);

console.log('new html len:', newHtml.length);
console.log('has cr-what section:', newHtml.includes('class="cr-what"'));
console.log('has cr-founder:', newHtml.includes('cr-founder'));
console.log('done');