import { readFileSync, writeFileSync, copyFileSync } from 'fs';
copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-tax-final2.bak');
const src = readFileSync('src/content/dra-pages.ts', 'utf8');

// 1. Fix build error: add missing css field to tax-services entry
// The entry is: "tax-services": {\n    title: "...",\n    html: '...',\n  },
// Find the closing of tax-services html string and add css before },
const keyIdx = src.indexOf('"tax-services": {');
const htmlTag = "html: '";
const htmlIdx = src.indexOf(htmlTag, keyIdx);
const htmlStart = htmlIdx + htmlTag.length;
// Find closing: ' followed by \n  },
const closePat = "',\n  },";
const closeIdx = src.indexOf(closePat, htmlStart);
if (closeIdx === -1) { console.error('no tax-services close'); process.exit(1); }

let result = src.slice(0, closeIdx + 2) + ",\n    css: \"/styles.css\"," + src.slice(closeIdx + 2);
// closeIdx+2 is after "'," -> we insert css line. Actually closePat is "',\n  }," so closeIdx points at the '.
// After "' comes ",\n  },". We want: ',\n    css: "/styles.css",\n  },
// Let's redo carefully.
result = src.slice(0, closeIdx) + "',\n    css: \"/styles.css\",\n  }," + src.slice(closeIdx + closePat.length);

// 2. Now do content edits on tax-services html only.
// Extract the tax-services html value to work on it.
const keyIdx2 = result.indexOf('"tax-services": {');
const htmlIdx2 = result.indexOf(htmlTag, keyIdx2);
const htmlStart2 = htmlIdx2 + htmlTag.length;
const closeIdx2 = result.indexOf("',\n    css: \"/styles.css\",\n  },", htmlStart2);
const oldEscaped = result.slice(htmlStart2, closeIdx2);

// Decode escaped string to actual HTML
let html = oldEscaped
  .replace(/\\n/g, '\n')
  .replace(/\\'/g, "'")
  .replace(/\\"/g, '"')
  .replace(/\\t/g, '\t')
  .replace(/\\\\/g, '\\');

// --- Content edits ---

// A. Tighten spacing below hero strip: reduce top padding on first section after strip.
// The hero strip is followed by sections. Add a scoped override to reduce excess spacing.
// We'll append a scoped CSS rule before </style> of the tax-services page (find last </style> in html).
// Actually simpler: target the section right after the strip. Let's add a CSS override block at the very start of html (after skip-link).
const spacingOverride = `<style>#main.tax-prep-page .tp-smarter{padding-top:28px!important}#main.tax-prep-page .tp-audience{padding-top:24px!important}#main.tax-prep-page .tp-pricing{padding-top:32px!important;padding-bottom:28px!important}#main.tax-prep-page .tp-process{padding-top:28px!important;padding-bottom:28px!important}#main.tax-prep-page .tp-faq{padding-top:24px!important;padding-bottom:24px!important}#main.tax-prep-page .tp-vip{padding-top:24px!important;padding-bottom:24px!important}</style>`;
// Insert right after the skip-link anchor
html = html.replace(/(<a class="skip-link" href="#main">Skip to content<\/a>)/, '$1' + spacingOverride);

// B. Rewrite visible sentences containing dashes with natural punctuation.
// Replace hyphens/dashes in visible text (not in CSS, URLs, class names, or code).
// We'll do targeted replacements of known phrases. Use HTML entity-aware replacements.

// Common dash patterns in visible text -> natural punctuation
const dashReplacements = [
  // "self-employed" -> "self employed" (visible text only, careful not to break class names)
  [/self-employed/g, 'self employed'],
  // "year-round" -> "year round"
  [/year-round/g, 'year round'],
  // "step-by-step" -> "step by step"
  [/step-by-step/g, 'step by step'],
  // "3-bureau" -> "three bureau"
  [/3-bureau/g, 'three bureau'],
  // "24/7" is fine (slash, not dash)
  // "Mon-Sat" / "Mon–Sat" patterns -> "Mon to Sat" (but these are in footer, keep simple)
  // "9:00am-8:00pm" -> "9:00am to 8:00pm"
  [/9:00am-8:00pm/g, '9:00am to 8:00pm'],
  [/9:00am&ndash;8:00pm/g, '9:00am to 8:00pm'],
  // "Mon-Sat" -> "Mon to Sat"
  [/Mon-Sat/g, 'Mon to Sat'],
  [/Mon&ndash;Sat/g, 'Mon to Sat'],
  // "Sunday-closed" -> "Sunday closed"
  [/Sunday-closed/g, 'Sunday closed'],
  // "one-on-one" -> "one on one"
  [/one-on-one/g, 'one on one'],
  // "up-to-date" -> "current"
  [/up-to-date/g, 'current'],
  // "long-term" -> "long term"
  [/long-term/g, 'long term'],
  // "short-term" -> "short term"
  [/short-term/g, 'short term'],
  // "non-profit" -> "nonprofit"
  [/non-profit/g, 'nonprofit'],
  // "re-enter" -> "reenter"
  [/re-enter/g, 'reenter'],
  // "co-signer" -> "cosigner"
  [/co-signer/g, 'cosigner'],
  // "co-sign" -> "cosign"
  [/co-sign\b/g, 'cosign'],
  // "out-of-pocket" -> "out of pocket"
  [/out-of-pocket/g, 'out of pocket'],
  // "face-to-face" -> "face to face"
  [/face-to-face/g, 'face to face'],
  // "follow-up" -> "follow up"
  [/follow-up/g, 'follow up'],
  // "check-in" -> "check in"
  [/check-in/g, 'check in'],
  // "sign-up" -> "sign up"
  [/sign-up/g, 'sign up'],
  // "set-up" -> "setup"
  [/set-up/g, 'setup'],
  // "walk-through" -> "walkthrough"
  [/walk-through/g, 'walkthrough'],
  // "pre-approved" -> "preapproved"
  [/pre-approved/g, 'preapproved'],
  // "well-being" -> "wellbeing"
  [/well-being/g, 'wellbeing'],
  // "decision-making" -> "decision making"
  [/decision-making/g, 'decision making'],
  // "goal-setting" -> "goal setting"
  [/goal-setting/g, 'goal setting'],
  // "money-saving" -> "money saving"
  [/money-saving/g, 'money saving'],
  // "time-saving" -> "time saving"
  [/time-saving/g, 'time saving'],
  // "user-friendly" -> "user friendly"
  [/user-friendly/g, 'user friendly'],
  // "client-focused" -> "client focused"
  [/client-focused/g, 'client focused'],
  // "results-driven" -> "results driven"
  [/results-driven/g, 'results driven'],
  // "goal-driven" -> "goal driven"
  [/goal-driven/g, 'goal driven'],
  // "value-packed" -> "value packed"
  [/value-packed/g, 'value packed'],
  // "easy-to-use" -> "easy to use"
  [/easy-to-use/g, 'easy to use'],
  // "ready-to-use" -> "ready to use"
  [/ready-to-use/g, 'ready to use'],
  // "built-in" -> "builtin"
  [/built-in/g, 'builtin'],
  // "hands-on" -> "hands on"
  [/hands-on/g, 'hands on'],
  // "step-by-step" already handled
  // "month-to-month" -> "month to month"
  [/month-to-month/g, 'month to month'],
  // "pay-as-you-go" -> "pay as you go"
  [/pay-as-you-go/g, 'pay as you go'],
  // "end-to-end" -> "end to end"
  [/end-to-end/g, 'end to end'],
  // "full-service" -> "full service"
  [/full-service/g, 'full service'],
  // "self-guided" -> "self guided"
  [/self-guided/g, 'self guided'],
  // "three-bureau" -> "three bureau"
  [/three-bureau/g, 'three bureau'],
  // "two-way" -> "two way"
  [/two-way/g, 'two way'],
  // "one-time" -> "one time"
  [/one-time/g, 'one time'],
  // "first-time" -> "first time"
  [/first-time/g, 'first time'],
  // "next-level" -> "next level"
  [/next-level/g, 'next level'],
  // "next-step" -> "next step"
  [/next-step/g, 'next step'],
  // "next-steps" -> "next steps"
  [/next-steps/g, 'next steps'],
  // "big-picture" -> "big picture"
  [/big-picture/g, 'big picture'],
  // "clear-cut" -> "clear cut"
  [/clear-cut/g, 'clear cut'],
  // "plain-English" -> "plain English"
  [/plain-English/g, 'plain English'],
  // "real-world" -> "real world"
  [/real-world/g, 'real world'],
  // "real-time" -> "real time"
  [/real-time/g, 'real time'],
  // "in-person" -> "in person"
  [/in-person/g, 'in person'],
  // "over-the-phone" -> "over the phone"
  [/over-the-phone/g, 'over the phone'],
  // "year-after-year" -> "year after year"
  [/year-after-year/g, 'year after year'],
];

// Apply dash replacements only to visible text, not CSS/URLs/class names.
// Strategy: split HTML by tags, only replace in text nodes (between > and <).
// Simple approach: process only text between > and <, and inside attribute values that are visible text (like alt, aria-label, title).
// For safety, we'll do a tag-aware split.
let outParts = [];
let lastIndex = 0;
let inTag = false;
let i = 0;
while (i < html.length) {
  if (html[i] === '<') {
    // text node before this tag
    const text = html.slice(lastIndex, i);
    let modText = text;
    for (const [re, rep] of dashReplacements) modText = modText.replace(re, rep);
    outParts.push(modText);
    // find end of tag
    const tagEnd = html.indexOf('>', i);
    if (tagEnd === -1) { outParts.push(html.slice(i)); lastIndex = html.length; i = html.length; break; }
    outParts.push(html.slice(i, tagEnd + 1));
    lastIndex = tagEnd + 1;
    i = tagEnd + 1;
  } else {
    i++;
  }
}
// remaining text
const remText = html.slice(lastIndex);
let modRem = remText;
for (const [re, rep] of dashReplacements) modRem = modRem.replace(re, rep);
outParts.push(modRem);
html = outParts.join('');

// C. Also handle dashes in FAQ answers and VIP copy - already covered by the text-node replacement above.

// Re-escape as single-quoted TS string
const escaped = html
  .replace(/\\/g, '\\\\')
  .replace(/'/g, "\\'")
  .replace(/\n/g, '\\n')
  .replace(/\t/g, '\\t');

// Rebuild: replace the old escaped html value with the new one
const finalResult = result.slice(0, htmlStart2) + escaped + result.slice(closeIdx2);
writeFileSync('src/content/dra-pages.ts', finalResult);

// Verify
const verify = readFileSync('src/content/dra-pages.ts', 'utf8');
const routeCount = (verify.match(/^\s*"?[a-z-]+"?:\s*\{/gm) || []).length;
console.log('route count:', routeCount);
console.log('tax-services has css:', /"tax-services"[\s\S]*?css:\s*"\/styles\.css"/.test(verify));
console.log('has real newline in tax-services html region: checking...');
const tsIdx = verify.indexOf('"tax-services": {');
const tsHtml = verify.indexOf("html: '", tsIdx);
const tsClose = verify.indexOf("',\n    css: \"/styles.css\",\n  },", tsHtml);
const region = verify.slice(tsHtml, tsClose);
console.log('real newline in region:', /\n/.test(region));
