import fs from 'fs';

const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

// --- 1. Replace the .tme-focus CSS rules with .tme-includes two-column rules ---
const oldCss =
  '.tme-focus{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:8px}' +
  '.tme-focus .fc{background:#FFFFFF;border:1px solid #E2DDD0;border-top:4px solid #B8924A;border-radius:12px;padding:22px 16px;text-align:center}' +
  '.tme-focus .fc h3{font-family:"Noto Serif Display",Georgia,serif;font-size:1.15rem;color:#0B192C;margin:0 0 8px}' +
  '.tme-focus .fc p{font-size:.86rem;color:#526071;margin:0;line-height:1.45}';

const newCss =
  '.tme-includes-h{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(1.4rem,2.4vw,1.9rem);color:#0B192C;margin:26px 0 6px;font-weight:700}' +
  '.tme-includes-sub{font-size:.95rem;color:#526071;margin:0 0 18px;max-width:680px}' +
  '.tme-includes{display:grid;grid-template-columns:repeat(2,1fr);gap:14px 28px;margin-top:6px}' +
  '.tme-includes .ti{display:flex;align-items:flex-start;gap:12px;background:#FFFFFF;border:1px solid #E2DDD0;border-left:3px solid #B8924A;border-radius:10px;padding:14px 16px}' +
  '.tme-includes .ti .tick{flex:0 0 22px;width:22px;height:22px;border-radius:50%;background:#B8924A;color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;margin-top:1px}' +
  '.tme-includes .ti .ti-body h3{font-family:"Noto Serif Display",Georgia,serif;font-size:1.02rem;color:#0B192C;margin:0 0 3px;font-weight:700}' +
  '.tme-includes .ti .ti-body p{font-size:.85rem;color:#526071;margin:0;line-height:1.45}' +
  '@media(max-width:880px){.tme-includes{grid-template-columns:1fr}}';

if (!s.includes(oldCss)) throw new Error('old focus CSS not found');
s = s.replace(oldCss, newCss);

// --- 2. Clarify the Meet Tier 1 intro (entry-level tax software & support package) ---
const oldIntro =
  '<p class="tme-intro">Tier 1 is the starting point for the Tax Mentorship Program &mdash; a guided foundation for people who are new to taxes or building a tax practice from the ground up. You will work through the essentials with mentorship and clear next steps.</p>';

const newIntro =
  '<p class="tme-intro">Tier 1 is the entry-level tax software and support package in the Tax Mentorship Program &mdash; built for people who are new to taxes or building a tax practice from the ground up. You get the tools, training, and guidance to start preparing returns with mentorship and clear next steps.</p>';

if (!s.includes(oldIntro)) throw new Error('old intro not found');
s = s.replace(oldIntro, newIntro);

// --- 3. Replace the 4 focus cards with the explicit "What Tier 1 Includes" section ---
const oldFocus =
  '<div class="tme-focus">' +
  '<div class="fc"><h3>Tax Preparation Fundamentals</h3><p>Core concepts, tax forms, and compliant filing processes.</p></div>' +
  '<div class="fc"><h3>Business Setup</h3><p>Proper business structure, registrations, and key setup steps.</p></div>' +
  '<div class="fc"><h3>Software Orientation</h3><p>Guidance on industry tax software and workflow setup.</p></div>' +
  '<div class="fc"><h3>Client Intake &amp; Compliance</h3><p>Intake workflows, IRS due diligence, and security compliance.</p></div>' +
  '</div>';

const newFocus =
  '<h3 class="tme-includes-h">What Tier 1 Includes</h3>' +
  '<p class="tme-includes-sub">Everything below is part of the Tier 1 package to help you get started preparing taxes with support.</p>' +
  '<div class="tme-includes">' +
  '<div class="ti"><span class="tick">&#10003;</span><div class="ti-body"><h3>Professional Tax Software</h3><p>Access to professional tax preparation software so you can prepare and file returns.</p></div></div>' +
  '<div class="ti"><span class="tick">&#10003;</span><div class="ti-body"><h3>Hands-On Software Training</h3><p>Step-by-step training on navigating the software and common return workflows.</p></div></div>' +
  '<div class="ti"><span class="tick">&#10003;</span><div class="ti-body"><h3>Live Technical Support</h3><p>Live support to help you work through software and setup questions as they come up.</p></div></div>' +
  '<div class="ti"><span class="tick">&#10003;</span><div class="ti-body"><h3>Tax Return Review Before IRS Submission</h3><p>A review of returns before they are submitted to help catch issues before filing.</p></div></div>' +
  '<div class="ti"><span class="tick">&#10003;</span><div class="ti-body"><h3>Client Intake Forms</h3><p>Ready-to-use intake forms to collect the information you need from each client.</p></div></div>' +
  '<div class="ti"><span class="tick">&#10003;</span><div class="ti-body"><h3>Marketing &amp; Social Media Guidance</h3><p>Guidance on marketing your services and using social media to reach clients.</p></div></div>' +
  '</div>';

if (!s.includes(oldFocus)) throw new Error('old focus markup not found');
s = s.replace(oldFocus, newFocus);

fs.writeFileSync(p, s);

const checks = [
  ['has What Tier 1 Includes heading', s.includes('What Tier 1 Includes')],
  ['has Professional Tax Software', s.includes('Professional Tax Software')],
  ['has Hands-On Software Training', s.includes('Hands-On Software Training')],
  ['has Live Technical Support', s.includes('Live Technical Support')],
  ['has Tax Return Review Before IRS Submission', s.includes('Tax Return Review Before IRS Submission')],
  ['has Client Intake Forms', s.includes('Client Intake Forms')],
  ['has Marketing & Social Media Guidance', s.includes('Marketing &amp; Social Media Guidance')],
  ['two-column grid', s.includes('.tme-includes{display:grid;grid-template-columns:repeat(2,1fr)')],
  ['mobile single col', s.includes('@media(max-width:880px){.tme-includes{grid-template-columns:1fr}}')],
  ['scheduler still present', s.includes('Eo6P4A5bLSnnPldXZ38e')],
  ['fallback still present', s.includes('Open the booking page')],
  ['old focus cards removed', !s.includes('class="tme-focus"')],
  ['old fc cards removed', !s.includes('Tax Preparation Fundamentals</h3>')],
];
checks.forEach(([k, v]) => console.log(k + ':', v));
console.log('Done.');
