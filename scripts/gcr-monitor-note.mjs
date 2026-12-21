import fs from 'fs';
const FILE = 'src/content/dra-pages.ts';
const lines = fs.readFileSync(FILE, 'utf8').split('\n');
const i = 158;
let line = lines[i];

// 1) CSS for the subtle breakdown line, right after .gcr-terms rule
const cssAnchor = '.gcr-terms{font-family:Montserrat,Arial,sans-serif;font-size:13.5px!important;color:#8FA2B7!important;margin:8px 0 0!important}';
if (!line.includes(cssAnchor)) { console.log('ERR css anchor'); process.exit(1); }
const cssAdd = cssAnchor + '.gcr-monitor-note{font-family:Montserrat,Arial,sans-serif;font-size:13px!important;line-height:1.5!important;color:#A9B8C9!important;margin:6px 0 0!important;letter-spacing:.01em}';
line = line.replace(cssAnchor, cssAdd);

// 2) Insert breakdown line directly beneath $77 / month (after the price row, before terms)
const priceRowEnd = '<span class="gcr-period">/ month</span></div>';
if (!line.includes(priceRowEnd)) { console.log('ERR price row'); process.exit(1); }
line = line.replace(priceRowEnd, priceRowEnd + '<p class="gcr-monitor-note">+ $20/month MyFreeScoreNow credit monitoring billed separately.</p>');

// 3) Replace the footer disclaimer
const oldFoot = 'Monthly support focused on document preparation. Credit monitoring billed separately.';
if (!line.includes(oldFoot)) { console.log('ERR footer'); process.exit(1); }
const newFoot = 'Monthly support focused on document preparation. Credit monitoring is outsourced through MyFreeScoreNow ($20/month) and billed separately as a third-party service. It is required to maintain active participation in the credit repair program. Confirm current fees and billing terms before enrollment.';
line = line.replace(oldFoot, newFoot);

lines[i] = line;
fs.writeFileSync(FILE, lines.join('\n'));

const v = fs.readFileSync(FILE, 'utf8');
console.log('monitor note markup:', v.includes('+ $20/month MyFreeScoreNow credit monitoring billed separately.'));
console.log('monitor note css:', v.includes('.gcr-monitor-note{'));
console.log('new footer:', v.includes('outsourced through MyFreeScoreNow ($20/month)'));
console.log('old footer gone:', !v.includes('Monthly support focused on document preparation. Credit monitoring billed separately.'));
console.log('start btn intact:', v.includes('Start My Credit Repair'));
