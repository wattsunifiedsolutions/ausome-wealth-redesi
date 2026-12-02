import fs from 'fs';
const path = 'src/content/dra-pages.ts';
let t = fs.readFileSync(path, 'utf8');

const tmStart = t.indexOf('"tax-mentorship": {');
const nextStart = t.indexOf('"interior-review": {');
const tmBlock = t.slice(tmStart, nextStart);

// TM block uses PLAIN double quotes (class="dra-footer"), unlike CR block (class=\"...\")
const oldFooterStart = tmBlock.indexOf('<footer class="dra-footer">');
if (oldFooterStart < 0) throw new Error('Could not find old dra-footer in TM block');
const oldFooterEnd = tmBlock.indexOf('</footer>', oldFooterStart);
if (oldFooterEnd < 0) throw new Error('Could not find old footer end');
const oldFooterRaw = tmBlock.slice(oldFooterStart, oldFooterEnd + '</footer>'.length);
console.log('Old TM footer found, length', oldFooterRaw.length);

// New compact footer — PLAIN double quotes + \n (backslash-n) to match TM block escaping
const newFooter =
  '<footer class="tm-footer-compact"><div class="tm-footer-inner">' +
  '<p class="tm-footer-contact"><a href="mailto:admin@downrightausomewealth.com">admin@downrightausomewealth.com</a></p>' +
  '<div class="tm-footer-social">' +
  '<a class="tm-social-icon" href="https://www.facebook.com/DownRightAwesomeWealth/" aria-label="Facebook"><img src="/assets/icon-facebook.svg" alt="Facebook" width="22" height="22"><span>Facebook</span></a>' +
  '<a class="tm-social-icon" href="https://www.instagram.com/downrightawesomewealth/" aria-label="Instagram"><img src="/assets/icon-instagram.svg" alt="Instagram" width="22" height="22"><span>Instagram</span></a>' +
  '<a class="tm-social-icon" href="https://www.tiktok.com/@deneshiarenee" aria-label="TikTok"><img src="/assets/icon-tiktok.svg" alt="TikTok" width="22" height="22"><span>TikTok</span></a>' +
  '</div>' +
  '<div class="tm-footer-legal"><span>&copy; 2026 Down Right Ausome Wealth. All rights reserved.</span>' +
  '<span class="tm-footer-links"><a href="testimonials.html">Testimonials</a><a href="faqs.html">FAQs</a><a href="privacy-policy.html">Privacy Policy</a><a href="terms-of-service.html">Terms of Service</a><a href="disclaimer.html">Disclaimer</a></span></div>' +
  '<p class="tm-compliance">No outcome, tax refund amount, or business revenue is guaranteed. Results depend on individual effort and market conditions.</p>' +
  '</div></footer>';

// Scoped CSS — use \n (backslash-n) to match TM block's newline escaping
const tmFooterCss =
  '\n.tm-footer-compact{background:#001B3D;color:#fff;padding:28px 20px 24px;font-size:13px;text-align:left}' +
  '\n.tm-footer-inner{max-width:1280px;margin:0 auto}' +
  '\n.tm-footer-compact a{color:#fff;text-decoration:none}' +
  '\n.tm-footer-compact a:hover{text-decoration:underline}' +
  '\n.tm-footer-compact .tm-footer-contact{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:8px 32px;margin:0 0 16px;font-size:14px}' +
  '\n.tm-footer-compact .tm-footer-contact a{font-weight:600}' +
  '\n.tm-footer-compact .tm-footer-social{display:flex;justify-content:flex-start;gap:28px;margin:0 0 16px}' +
  '\n.tm-footer-compact .tm-social-icon{display:inline-flex;align-items:center;gap:6px}' +
  '\n.tm-footer-compact .tm-social-icon img{display:block;width:22px;height:22px}' +
  '\n.tm-footer-compact .tm-footer-legal{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 24px;margin:0 0 12px;padding-top:16px;border-top:1px solid rgba(255,255,255,.15);font-size:12px;color:rgba(255,255,255,.8)}' +
  '\n.tm-footer-compact .tm-footer-legal a{color:#fff;text-decoration:underline}' +
  '\n.tm-footer-compact .tm-footer-links{display:flex;flex-wrap:wrap;gap:8px 24px}' +
  '\n.tm-footer-compact .tm-compliance{margin:0;text-align:left;font-size:12px;color:rgba(255,255,255,.6)}\n';

let newTmBlock = tmBlock;

// Replace footer
const occ = newTmBlock.split(oldFooterRaw).length - 1;
if (occ !== 1) throw new Error('Expected exactly 1 occurrence of old footer, found ' + occ);
newTmBlock = newTmBlock.replace(oldFooterRaw, newFooter);

// Insert scoped CSS right before </style> in TM block
const styleClose = newTmBlock.indexOf('</style>');
if (styleClose < 0) throw new Error('Could not find </style> in TM block');
newTmBlock = newTmBlock.slice(0, styleClose) + tmFooterCss + newTmBlock.slice(styleClose);

t = t.slice(0, tmStart) + newTmBlock + t.slice(nextStart);
fs.writeFileSync(path, t);
console.log('Done. TM footer replaced with compact navy footer; scoped CSS inserted before </style>.');