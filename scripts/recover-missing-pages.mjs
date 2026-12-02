import fs from 'fs';

const PROD = 'https://ausome-wealth-redesi.vibepreview.app';
const GH = 'https://raw.githubusercontent.com/wattsunifiedsolutions/ausome-wealth-redesi/9c43022bcdbbc4049cda77c203b0aa319d2a6655/src/content/dra-pages.ts';

const get = async (url) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + ' -> ' + r.status);
  return r.text();
};

// Convert a rendered HTML fragment into a single-line TS single-quoted string.
const toTsString = (html) =>
  html
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '')
    .replace(/\n/g, '\\n');

// Strip absolute production origin -> relative paths.
const relativize = (html) =>
  html
    .replace(/https:\/\/ausome-wealth-redesi\.vibepreview\.app/g, '')
    // DraPage renders the shared header; drop any header captured in the body.
    .replace(/<header class="dra-header">[\s\S]*?<\/header>\s*/g, '');

// Extract the page body (skip-link .. </footer>) from a rendered page.
const extractBody = (html) => {
  const start = html.indexOf('<a class="skip-link"');
  const end = html.lastIndexOf('</footer>');
  if (start === -1 || end === -1) throw new Error('body markers not found');
  return html.slice(start, end + '</footer>'.length);
};

const path = 'src/content/dra-pages.ts';
let t = fs.readFileSync(path, 'utf8');

const entries = [];

// 1. index — from published homepage
{
  const raw = await get(PROD + '/');
  const body = toTsString(relativize(extractBody(raw)));
  entries.push(
    `  "index": {\n    title: "Down Right Ausome Wealth | Tax & Credit Solutions in Buford, GA",\n    css: "/home.css",\n    html: '${body}',\n  },`,
  );
}

// 2. about — from published about page
{
  const raw = await get(PROD + '/about.html');
  const body = toTsString(relativize(extractBody(raw)));
  entries.push(
    `  "about": {\n    title: "About | Down Right Ausome Wealth",\n    css: "/styles.css",\n    html: '${body}',\n  },`,
  );
}

// 3. tax-waitlist — from GitHub commit 9c43022 (exact committed entry)
{
  const src = await get(GH);
  const keyIdx = src.indexOf('"tax-waitlist": {');
  if (keyIdx === -1) throw new Error('tax-waitlist not in GitHub source');
  const nextKey = src.indexOf('\n  "', keyIdx + 20);
  let entry = src.slice(keyIdx, nextKey > -1 ? nextKey : undefined).trim();
  if (!entry.endsWith(',')) entry += ',';
  entries.push('  ' + entry);
}

// Insert the missing entries before the closing "};" of the pages object.
const closeIdx = t.lastIndexOf('\n};');
if (closeIdx === -1) throw new Error('pages closing brace not found');
const insertion = entries.join('\n\n') + '\n';
t = t.slice(0, closeIdx) + '\n' + insertion + t.slice(closeIdx);

fs.writeFileSync(path, t);

// Report state
const keys = [...t.matchAll(/^\s{2}"([a-z-]+)":\s*\{/gm)].map((m) => m[1]);
console.log('keys:', keys.join(', '));
console.log('total:', keys.length);
console.log('duplicates:', keys.length - new Set(keys).size);
