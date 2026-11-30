import fs from "fs";

const f = "src/content/dra-pages.ts";
let s = fs.readFileSync(f, "utf8");

// The inline loader script content (plain JS, no TS-string escaping needed).
const loaderJs =
  "(function(){var f=document.querySelector('iframe[data-src]');if(!f)return;if(!('IntersectionObserver' in window)){f.src=f.dataset.src;return;}var io=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){f.src=f.dataset.src;io.disconnect();}});},{rootMargin:'200px'});io.observe(f);})();";

// Encode as base64 and decode at runtime to avoid all TS-string escaping pain.
const b64 = Buffer.from(loaderJs).toString("base64");
const loaderTag =
  '<script>eval(atob(\\"' + b64 + '\\"))</script>';

// The iframe was already deferred in a prior partial run? Check both states.
const deferredIframe =
  '<iframe data-src=\\"https://draw.downrightausomewealth.com/widget/booking/KSyXDKzUZtOGVEZbXiGI\\" title=\\"Schedule your DIY kickoff call\\" loading=\\"lazy\\" src=\\"about:blank\\"></iframe>';
const originalIframe =
  '<iframe src=\\"https://draw.downrightausomewealth.com/widget/booking/KSyXDKzUZtOGVEZbXiGI\\" title=\\"Schedule your DIY kickoff call\\" loading=\\"lazy\\"></iframe>';

if (s.includes(deferredIframe)) {
  // already deferred; just ensure loader present
  if (!s.includes(b64)) {
    s = s.replace(deferredIframe, deferredIframe + loaderTag);
    console.log("loader injected (iframe already deferred)");
  } else {
    console.log("already done");
  }
} else if (s.includes(originalIframe)) {
  s = s.replace(originalIframe, deferredIframe + loaderTag);
  console.log("iframe deferred + loader injected");
} else {
  console.error("booking iframe not found in either state");
  process.exit(1);
}

fs.writeFileSync(f, s, "utf8");
console.log("done");
