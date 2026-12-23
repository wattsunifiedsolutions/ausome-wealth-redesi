// The strip <section> is a grid container whose single auto column sizes to
// max-content, so on phones the inner wrapper could not fill the width. Make the
// section a plain block on phones so the three pills span the strip evenly.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "src/content/dra-pages.ts";
let src = readFileSync(FILE, "utf8");

const P = "html body #main.tax-prep-page.tax-prep-page";
const FROM = `${P} .tp-filing-strip{padding:22px 0 20px!important;overflow:hidden!important}`;
const TO = `${P} .tp-filing-strip{display:block!important;padding:22px 0 20px!important;overflow:hidden!important}`;

if (!src.includes(FROM)) throw new Error("strip mobile rule not found");
src = src.replace(FROM, TO);
writeFileSync(FILE, src);
console.log("ok");
