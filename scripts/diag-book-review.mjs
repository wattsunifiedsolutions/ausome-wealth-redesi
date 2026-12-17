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
const d = lit.text;
const a = d.indexOf('<div class="dc-review">');
const b = d.indexOf('<div class="dc-date"');
console.log("review block a,b", a, b);
console.log(JSON.stringify(d.slice(a, b)));
