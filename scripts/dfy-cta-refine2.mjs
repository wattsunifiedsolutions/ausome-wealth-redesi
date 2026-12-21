import fs from "fs";
const p = "src/content/dra-pages.ts";
let s = fs.readFileSync(p, "utf8");

const oldArcs = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 420" fill="none" stroke="#d6b783" stroke-linecap="round">
<g opacity=".6">
<path d="M960 -20C820 70 720 140 640 232" stroke-width="1"/>
<path d="M960 44C844 122 752 182 682 264" stroke-width=".8" opacity=".7"/>
<path d="M-60 442C104 352 204 282 284 192" stroke-width="1"/>
<path d="M-60 378C84 300 172 242 242 162" stroke-width=".8" opacity=".7"/>
</g>
</svg>`;

const newArcs = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 420" fill="none" stroke="#d6b783" stroke-linecap="round">
<g opacity=".7">
<path d="M960 -60A320 320 0 0 1 640 260" stroke-width="1"/>
<path d="M960 0A260 260 0 0 1 700 260" stroke-width=".8" opacity=".75"/>
<path d="M0 480A320 320 0 0 1 320 160" stroke-width="1"/>
<path d="M0 420A260 260 0 0 1 260 160" stroke-width=".8" opacity=".75"/>
</g>
</svg>`;

const enc = (x) => encodeURIComponent(x);
const pairs = [
  [enc(oldArcs), enc(newArcs)],
  ["pointer-events:none;opacity:.34;background:", "pointer-events:none;opacity:.4;background:"],
  [
    ".dfy-dfy-copy{max-width:560px;",
    ".dfy-dfy-copy{max-width:600px;",
  ],
];

for (const [a, b] of pairs) {
  if (!s.includes(a)) throw new Error("missing: " + a.slice(0, 60));
  s = s.replace(a, b);
}
fs.writeFileSync(p, s);
console.log("arcs refined");
