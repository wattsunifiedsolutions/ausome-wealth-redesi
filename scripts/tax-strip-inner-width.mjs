// The strip <section> is a grid container, so its single auto column shrank the
// inner wrapper to max-content on phones. Force the wrapper to fill the width so
// the three pills span the strip evenly.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "src/content/dra-pages.ts";
let src = readFileSync(FILE, "utf8");

const P = "html body #main.tax-prep-page.tax-prep-page";
const FROM = `${P} .tp-filing-inner{display:block!important;padding:0!important}`;
const TO = `${P} .tp-filing-inner{display:block!important;width:100%!important;padding:0!important}`;

if (!src.includes(FROM)) throw new Error("inner rule not found");
src = src.replace(FROM, TO);
writeFileSync(FILE, src);
console.log("ok");
