import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const start = s.indexOf('pages["credit-onboarding"] = {');
if (start === -1) throw new Error("credit-onboarding block not found");
const endMarker = "\n};\n";
const end = s.indexOf(endMarker, start);
if (end === -1) throw new Error("block end not found");

const FORM_ID = "nxYXLUbIZx3kvkLt3o2F";
const FORM_URL = `https://draw.downrightausomewealth.com/widget/form/${FORM_ID}`;

const css = [
  "html:has(#main.co-page),body:has(#main.co-page){margin:0!important;padding:0!important;background:#f7f1e3}",
  "#main.co-page{width:100%;max-width:none;margin:0;padding:0;border:0;background:#f7f1e3}",
  "#main.co-page .co-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 18px;padding:12px 18px;background:#0b2340;color:#f8f1de;text-align:center;border-bottom:3px solid #c99a5c}",
  '#main.co-page .co-bar strong{font-family:Georgia,"Cormorant Garamond",serif;font-size:17px;font-weight:600;letter-spacing:.02em;color:#fffaf1}',
  "#main.co-page .co-bar span{font-size:13px;color:#e6d9bd}",
  "#main.co-page .co-bar a{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:9px 20px;border-radius:6px;background:linear-gradient(180deg,#f0d49a,#c99a5c);color:#0b2340;font-weight:800;font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;border:1px solid #f6e3b5;box-shadow:0 8px 18px rgba(0,0,0,.22)}",
  "#main.co-page .co-form-wrap{width:100%;max-width:1120px;margin:0 auto;padding:0}",
  "#main.co-page .co-frame{display:block;width:100%;height:1656px;min-height:1656px;margin:0;padding:0;border:0;border-radius:4px;background:#f7f1e3}",
  "@media(max-width:640px){#main.co-page .co-bar{padding:10px 12px;gap:6px}#main.co-page .co-bar strong{font-size:15px}#main.co-page .co-bar span{display:none}#main.co-page .co-bar a{min-height:44px;width:100%}#main.co-page .co-frame{height:2300px;min-height:2300px}}",
].join("");

const frameAttrs = [
  `id="inline-${FORM_ID}"`,
  `class="co-frame"`,
  `src="${FORM_URL}"`,
  `style="width:100%;height:1656px;border:none;border-radius:4px"`,
  `data-layout="{'id':'INLINE'}"`,
  `data-trigger-type="alwaysShow"`,
  `data-trigger-value=""`,
  `data-activation-type="alwaysActivated"`,
  `data-activation-value=""`,
  `data-deactivation-type="neverDeactivate"`,
  `data-deactivation-value=""`,
  `data-form-name="Onboarding Form"`,
  `data-height="1656"`,
  `data-layout-iframe-id="inline-${FORM_ID}"`,
  `data-form-id="${FORM_ID}"`,
  `data-cookie-consent="true"`,
  `data-cookie-consent-provider="auto"`,
  `title="Onboarding Form"`,
].join(" ");

const html = [
  `<main id="main" class="co-page">`,
  `<style>${css}</style>`,
  `<div class="co-bar"><strong>Step 2 — Onboarding</strong><span>Secure form · about 5 minutes</span><a href="${FORM_URL}" target="_blank" rel="noopener noreferrer">Open the form</a></div>`,
  `<div class="co-form-wrap"><iframe ${frameAttrs}></iframe></div>`,
  // The widget's resize helper is appended after mount by
  // src/lib/onboarding-embed.ts — a <script> injected through
  // dangerouslySetInnerHTML never executes in React.
  `</main>`,
].join("");

const block = `pages["credit-onboarding"] = {
  title: "Credit Onboarding | Down Right Ausome Wealth",
  css: "/styles.css",
  html: \`${html}\`,
};`;

s = s.slice(0, start) + block + s.slice(end + endMarker.length - 1);

fs.writeFileSync(file, s);
console.log("credit-onboarding page rebuilt with the inline onboarding form embed");
