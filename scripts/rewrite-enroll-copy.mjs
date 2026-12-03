import fs from 'fs';
const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

const repls = [
  // Hero eyebrow
  ['<div class="tme-eyebrow">DRA Tax &amp; Financial Solutions &bull; Tax Mentorship</div>',
   '<div class="tme-eyebrow">DRA TAX MENTORSHIP</div>'],
  // Hero headline
  ['<h1 class="tme-h1">Enroll in the Tax Mentorship.</h1>',
   '<h1 class="tme-h1">Ready to Prepare Taxes for Clients?</h1>'],
  // Hero body
  ['<p class="tme-lead">Start with Tier 1 and build your foundation in tax preparation and business setup.</p>',
   '<p class="tme-lead">Get the software, training, and support you need to prepare your first client returns.</p>'],
  // Hero button
  ['<a class="tme-btn" href="#schedule">Schedule Your Enrollment Call</a>',
   '<a class="tme-btn" href="#schedule">Book Your Tier 1 Call</a>'],
  // Tier eyebrow
  ['<div class="tme-eyebrow">For New &amp; Aspiring Preparers</div>',
   '<div class="tme-eyebrow">FOR NEW TAX PREPARERS</div>'],
  // Tier intro (has &mdash; em dash, replace entirely)
  ['<p class="tme-intro">Tier 1 is the entry-level tax software and support package in the Tax Mentorship Program &mdash; built for people who are new to taxes or building a tax practice from the ground up. You get the tools, training, and guidance to start preparing returns with mentorship and clear next steps.</p>',
   '<p class="tme-intro">If you&rsquo;re getting ready to take on clients, Tier 1 helps you learn the software, gather client information, and get returns reviewed before they&rsquo;re sent to the IRS.</p>'],
  // Remove redundant intro sub-sentence under "What Tier 1 Includes"
  ['<p class="tme-includes-sub">Everything below is part of the Tier 1 package to help you get started preparing taxes with support.</p>',
   ''],
  // Inclusion 1
  ['<h3>Professional Tax Software</h3><p>Access to professional tax preparation software so you can prepare and file returns.</p>',
   '<h3>Professional Tax Software</h3><p>Prepare and file returns using professional tax software.</p>'],
  // Inclusion 2
  ['<h3>Hands-On Software Training</h3><p>Step-by-step training on navigating the software and common return workflows.</p>',
   '<h3>Guided Software Training</h3><p>Practice entering return information and learn how to move through the software.</p>'],
  // Inclusion 3
  ['<h3>Live Technical Support</h3><p>Live support to help you work through software and setup questions as they come up.</p>',
   '<h3>Live Technical Support</h3><p>Get help when you run into a question about the software or setup.</p>'],
  // Inclusion 4
  ['<h3>Tax Return Review Before IRS Submission</h3><p>A review of returns before they are submitted to help catch issues before filing.</p>',
   '<h3>Tax Return Review Before IRS Submission</h3><p>Have client returns reviewed before they&rsquo;re sent to the IRS.</p>'],
  // Inclusion 5
  ['<h3>Client Intake Forms</h3><p>Ready-to-use intake forms to collect the information you need from each client.</p>',
   '<h3>Client Intake Forms</h3><p>Collect the information you need before you start a return.</p>'],
  // Inclusion 6
  ['<h3>Marketing &amp; Social Media Guidance</h3><p>Guidance on marketing your services and using social media to reach clients.</p>',
   '<h3>Marketing and Social Media Guidance</h3><p>Learn how to talk about your services and reach potential clients.</p>'],
  // Remove redundant enrollment eyebrow (repeats booking title)
  ['<div class="tme-eyebrow" style="color:#DFC281">Enrollment Call</div>',
   ''],
  // Scheduler title
  ['<h2 class="tme-h2">Schedule Your Enrollment Call</h2>',
   '<h2 class="tme-h2">Book Your Tier 1 Call</h2>'],
  // Scheduler description (has &mdash; em dash)
  ['<p class="tme-intro">Choose a time to discuss Tier 1, ask your questions, and go over the next steps. This call is a consultation to talk through enrollment &mdash; not completed enrollment.</p>',
   '<p class="tme-intro">Pick a time that works for you. We&rsquo;ll walk through the package, answer your questions, and explain how to enroll if it&rsquo;s a good fit.</p>'],
  // Scheduler iframe title
  ['title="DRA Tax Mentorship enrollment scheduler"',
   'title="DRA Tax Mentorship enrollment scheduler"'],
  // Fallback label (has &rarr; arrow and "Can't")
  ['Can&rsquo;t see the scheduler? Open the booking page to schedule your enrollment call &rarr;',
   'Open the booking calendar in a new tab'],
];

for (const [old, neu] of repls) {
  if (!s.includes(old)) {
    console.error('NOT FOUND:', JSON.stringify(old.slice(0, 80)));
    process.exit(1);
  }
  s = s.replace(old, neu);
}

fs.writeFileSync(p, s);

// Verify no dashes in visible enrollment page copy
const startMarker = '"tax-mentorship-enroll":';
const startIdx = s.indexOf(startMarker);
const entryStart = s.indexOf("html: '", startIdx);
const entryEnd = s.indexOf("',", entryStart + 7);
const entryHtml = s.slice(entryStart, entryEnd);

// Check for hyphens, en dashes, em dashes in text content (not in CSS/URLs/attributes)
// Extract visible text by stripping tags and style blocks
const cssBlock = entryHtml.match(/<style>.*?<\/style>/s);
const cssText = cssBlock ? cssBlock[0] : '';
const bodyHtml = entryHtml.replace(/<style>.*?<\/style>/s, '');
const visibleText = bodyHtml.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');

const dashCheck = /[-\u2013\u2014]/.test(visibleText);
console.log('Visible text has dash/en/em:', dashCheck);
if (dashCheck) {
  // find which words have hyphens
  const matches = visibleText.match(/[\w]*[-\u2013\u2014][\w]*/g);
  console.log('Words with dashes:', JSON.stringify(matches));
}
console.log('Done.');