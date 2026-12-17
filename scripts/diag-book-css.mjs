import fs from "node:fs";
import ts from "typescript";

const FILE = "src/content/dra-pages.ts";
const src = fs.readFileSync(FILE, "utf8");
const sf = ts.createSourceFile(FILE, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

let lit = null;
const visit = (node) => {
  if (lit) return;
  if (ts.isPropertyAssignment(node)) {
    const nn = node.name;
    const key = ts.isStringLiteral(nn) || ts.isIdentifier(nn) ? nn.text : null;
    if (key === "book-a-consultation" && ts.isObjectLiteralExpression(node.initializer)) {
      for (const prop of node.initializer.properties) {
        if (!ts.isPropertyAssignment(prop)) continue;
        const pn = prop.name;
        const pk = ts.isStringLiteral(pn) || ts.isIdentifier(pn) ? pn.text : null;
        if (pk === "html" && ts.isStringLiteral(prop.initializer)) lit = prop.initializer;
      }
    }
  }
  ts.forEachChild(node, visit);
};
visit(sf);
const decoded = lit.text;
const styleStart = decoded.indexOf("<style>");
const styleEnd = decoded.indexOf("</style>", styleStart);
const css = decoded.slice(styleStart, styleEnd);
fs.writeFileSync("scripts/book-css.txt", css);
console.log("css len", css.length);
const sels = [
  "dc-head",
  "dc-eyebrow",
  "dc-ornament",
  "dc-subtitle",
  "dc-flow",
  "dc-grid",
  "dc-review",
  "dc-rule",
  "dc-checklist",
  "dc-help",
  "dc-date",
];
for (const sel of sels) {
  const idx = css.indexOf("." + sel);
  console.log(sel, idx === -1 ? "MISSING" : "ok@" + idx);
}
