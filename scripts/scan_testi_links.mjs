import ts from "typescript";
import fs from "fs";
const file = "src/content/dra-pages.ts";
const src = ts.createSourceFile(
  file,
  fs.readFileSync(file, "utf8"),
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.TS,
);
function nameOf(n) {
  if (!n) return null;
  if (ts.isStringLiteral(n) || ts.isIdentifier(n)) return n.text;
  return null;
}
const found = [];
function visit(node) {
  if (ts.isPropertyAssignment(node)) {
    const key = nameOf(node.name);
    if (key && ts.isObjectLiteralExpression(node.initializer)) {
      for (const p of node.initializer.properties) {
        if (ts.isPropertyAssignment(p) && nameOf(p.name) === "html") {
          const init = p.initializer;
          if (ts.isStringLiteral(init) || ts.isNoSubstitutionTemplateLiteral(init)) {
            const txt = init.text;
            const hits = [];
            const re = /testimonials/gi;
            let m;
            while ((m = re.exec(txt))) {
              hits.push(txt.slice(Math.max(0, m.index - 90), m.index + 60).replace(/\n/g, " "));
            }
            if (hits.length) found.push({ key, count: hits.length, hits: hits.slice(0, 6) });
          }
        }
      }
    }
  }
  ts.forEachChild(node, visit);
}
visit(src);
for (const f of found) {
  console.log("### " + f.key + " (" + f.count + ")");
  f.hits.forEach((h) => console.log("   " + h));
}
