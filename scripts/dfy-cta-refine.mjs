import fs from "fs";
const p = "src/content/dra-pages.ts";
let s = fs.readFileSync(p, "utf8");

const oldCorner = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#d6b783" stroke-linecap="round">
<path d="M4 30V12a8 8 0 0 1 8-8h18" stroke-width="1.35"/>
<path d="M4 42V16a12 12 0 0 1 12-12h22" stroke-width=".8" opacity=".5"/>
<path d="M18 26c8 0 14-6 14-14" stroke-width="1" opacity=".85"/>
<path d="M32 12c0 4-3 7-7 7" stroke-width=".9" opacity=".55"/>
<circle cx="9" cy="9" r="1.7" fill="#d6b783" stroke="none"/>
</svg>`;

const newCorner = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#e2c48f" stroke-linecap="round">
<path d="M3 34V13a10 10 0 0 1 10-10h21" stroke-width="1.5"/>
<path d="M3 46V17a14 14 0 0 1 14-14h24" stroke-width=".8" opacity=".45"/>
<path d="M17 27c9 0 15-6 15-15" stroke-width="1.1" opacity=".9"/>
<path d="M33 12c0 5-4 9-9 9" stroke-width=".9" opacity=".6"/>
<circle cx="8" cy="8" r="1.8" fill="#e2c48f" stroke="none"/>
<circle cx="26" cy="26" r="1.2" fill="#e2c48f" stroke="none" opacity=".8"/>
</svg>`;

const oldArcs = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 420" fill="none" stroke="#d6b783" stroke-linecap="round">
<g opacity=".55">
<path d="M-40 420C120 300 250 180 470 118" stroke-width="1"/>
<path d="M-40 468C140 336 272 202 502 138" stroke-width=".8" opacity=".7"/>
<path d="M940 -40C780 80 650 200 430 262" stroke-width="1"/>
<path d="M940 8C760 136 630 244 400 304" stroke-width=".8" opacity=".7"/>
</g>
</svg>`;

const newArcs = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 420" fill="none" stroke="#d6b783" stroke-linecap="round">
<g opacity=".6">
<path d="M960 -20C820 70 720 140 640 232" stroke-width="1"/>
<path d="M960 44C844 122 752 182 682 264" stroke-width=".8" opacity=".7"/>
<path d="M-60 442C104 352 204 282 284 192" stroke-width="1"/>
<path d="M-60 378C84 300 172 242 242 162" stroke-width=".8" opacity=".7"/>
</g>
</svg>`;

const enc = (x) => encodeURIComponent(x);
const pairs = [
  [enc(oldCorner), enc(newCorner)],
  [enc(oldArcs), enc(newArcs)],
  ["pointer-events:none;opacity:.42;background:", "pointer-events:none;opacity:.34;background:"],
  [
    ".dfy-dfy-copy a{color:#e8cfa0;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}",
    ".dfy-dfy-copy a{color:#e8cfa0;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px;white-space:nowrap}",
  ],
];

for (const [a, b] of pairs) {
  if (!s.includes(a)) throw new Error("missing: " + a.slice(0, 60));
  s = s.replace(a, b);
}
fs.writeFileSync(p, s);
console.log("refined ok");
