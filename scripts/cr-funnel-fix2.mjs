import ts from "typescript";
import fs from "node:fs";

const FILE = "src/content/dra-pages.ts";
const src = fs.readFileSync(FILE, "utf8");
const sf = ts.createSourceFile(FILE, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

let entry = null;
function visit(node) {
  if (ts.isPropertyAssignment(node)) {
    const name = node.name.getText(sf).replace(/^["']|["']$/g, "");
    if (name === "credit-repair") entry = node;
  }
  ts.forEachChild(node, visit);
}
visit(sf);
let htmlNode = null;
for (const p of entry.initializer.properties) {
  if (ts.isPropertyAssignment(p) && p.name.getText(sf).replace(/^["']|["']$/g, "") === "html")
    htmlNode = p.initializer;
}
let html = htmlNode.text;

function once(oldStr, newStr, label) {
  const count = html.split(oldStr).length - 1;
  if (count !== 1) throw new Error(`[${label}] expected 1 match, found ${count}`);
  html = html.replace(oldStr, () => newStr);
}

once(
  "#main.dra-credit-funnel .dcf-faq-item{border-bottom:1px solid #ddcfb6}",
  "#main.dra-credit-funnel .dcf-faq-item{background:transparent;margin:0;padding:0;border:0;border-bottom:1px solid #ddcfb6;border-radius:0;box-shadow:none}",
  "faq row reset",
);

once(
  "#main.dra-credit-funnel .dcf-trust-list{display:grid;grid-template-columns:1fr;justify-items:center;text-align:center;gap:6px;padding:0 20px}",
  "#main.dra-credit-funnel .dcf-trust-list{display:grid;grid-template-columns:1fr;justify-items:center;text-align:center;gap:6px;padding:0 20px}\n#main.dra-credit-funnel .dcf-trust-list li{display:block}\n#main.dra-credit-funnel .dcf-trust-ico{display:none}",
  "mobile trust align",
);

const literal = JSON.stringify(html);
const out = src.slice(0, htmlNode.getStart(sf)) + literal + src.slice(htmlNode.getEnd());
fs.writeFileSync(FILE, out);
console.log("OK", html.length);
