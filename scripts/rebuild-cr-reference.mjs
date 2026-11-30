import fs from "fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const start = s.indexOf('"credit-resources":');
const htmlKey = s.indexOf("html: '", start);
const footerClose = s.indexOf("</footer>',", start);
// html string content (without surrounding quotes)
const htmlStart = htmlKey + 7;
const htmlEnd = s.indexOf("'", footerClose + 9); // closing quote of html string
// Actually footerClose points at </footer>'  — the quote right after </footer>
// The html string is from htmlStart to the quote before ,\n    css:
// Let's find the closing quote precisely: it's the ' right after </footer>
const closeQuote = s.indexOf("'", s.indexOf("</footer>", start));
const html = s.slice(htmlStart, closeQuote);

// Locate <main ...> open and </main> close within html
const mainOpenTag = '<main id=\\"main\\" class=\\"credit-services\\">';
const mainOpenIdx = html.indexOf(mainOpenTag);
const mainCloseIdx = html.indexOf("</main>", mainOpenIdx);
if (mainOpenIdx === -1 || mainCloseIdx === -1) {
  console.error("main boundaries not found", mainOpenIdx, mainCloseIdx);
  process.exit(1);
}
const mainInnerStart = mainOpenIdx + mainOpenTag.length;
const mainInnerEnd = mainCloseIdx; // position of </main>

// Build the new main inner content: one scoped <style> + 7 sections.
// Use escaped quotes (\") since the html string is single-quoted TS.
const Q = '\\"';

const newMainInner =
`<style>
#main.credit-services{--cs-navy:#00183d;--cs-gold:#d6c08f;--cs-ivory:#f5f0e8;--cs-blue:#eaf2fb;--cs-blue2:#dceaf6;--cs-line:#e3e9f1;--cs-ink:#00183d;--cs-muted:#3a4a5a}
#main.credit-services *{box-sizing:border-box}
#main.credit-services{background:#fff;color:var(--cs-ink);font-family:Montserrat,Arial,sans-serif}
/* HERO */
#main.credit-services .cr-hero{position:relative;display:grid;grid-template-columns:1fr 1fr;align-items:stretch;min-height:clamp(420px,46vw,640px);background:linear-gradient(100deg,#eaf2fb 0%,#f4f8fc 42%,#ffffff 100%)}
#main.credit-services .cr-hero-copy{display:flex;flex-direction:column;justify-content:center;padding:clamp(28px,5vw,80px) clamp(24px,5vw,72px);max-width:640px}
#main.credit-services .cr-hero-pill{display:inline-block;width:fit-content;background:var(--cs-blue);color:var(--cs-navy);font:700 12px/1 Montserrat,Arial,sans-serif;letter-spacing:2.5px;text-transform:uppercase;padding:8px 16px;border-radius:999px;margin:0 0 22px}
#main.credit-services .cr-hero h1{font:600 clamp(38px,5.4vw,64px)/1.02 "Cormorant Garamond",Georgia,serif;color:var(--cs-navy);margin:0 0 18px;letter-spacing:-.5px}
#main.credit-services .cr-hero h1 em{font-style:italic;color:var(--cs-navy)}
#main.credit-services .cr-hero p{font-size:clamp(15px,1.4vw,19px);line-height:1.55;color:var(--cs-muted);margin:0 0 28px;max-width:46ch}
#main.credit-services .cr-hero-btn{display:inline-flex;align-items:center;gap:8px;width:fit-content;background:var(--cs-navy);color:#fff;font:700 15px/1 Montserrat,Arial,sans-serif;padding:15px 30px;border-radius:8px;text-decoration:none;transition:background .2s ease,transform .2s ease}
#main.credit-services .cr-hero-btn:hover{background:#002a5e;transform:translateY(-2px)}
#main.credit-services .cr-hero-photo{position:relative;overflow:hidden}
#main.credit-services .cr-hero-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center}
/* PATHWAYS */
#main.credit-services .cr-pathways{background:#fff;padding:clamp(40px,6vw,72px) clamp(20px,4vw,48px)}
#main.credit-services .cr-pathways-inner{max-width:1180px;margin:0 auto}
#main.credit-services .cr-sec-head{display:flex;align-items:center;justify-content:center;gap:18px;margin:0 0 36px}
#main.credit-services .cr-sec-head .rule{flex:0 0 60px;height:1px;background:var(--cs-gold)}
#main.credit-services .cr-sec-head h2{font:600 clamp(26px,3.4vw,40px)/1.1 "Cormorant Garamond",Georgia,serif;color:var(--cs-navy);margin:0;text-align:center;white-space:nowrap}
#main.credit-services .cr-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
#main.credit-services .cr-card{position:relative;background:#fff;border:1px solid var(--cs-line);border-radius:12px;padding:24px 22px 26px;min-height:170px;transition:box-shadow .2s ease,border-color .2s ease;text-decoration:none;color:inherit;display:flex;flex-direction:column}
#main.credit-services .cr-card:hover{box-shadow:0 8px 24px rgba(0,24,61,.10);border-color:var(--cs-gold)}
#main.credit-services .cr-card .cr-card-icon{width:38px;height:38px;border-radius:8px;background:var(--cs-blue);display:flex;align-items:center;justify-content:center;margin:0 0 14px}
#main.credit-services .cr-card .cr-card-icon svg{width:20px;height:20px;stroke:var(--cs-navy);fill:none;stroke-width:2}
#main.credit-services .cr-card .cr-card-arrow{position:absolute;top:20px;right:20px;color:var(--cs-gold);font-size:18px;line-height:1}
#main.credit-services .cr-card h3{font:700 17px/1.2 Montserrat,Arial,sans-serif;color:var(--cs-navy);margin:0 0 8px}
#main.credit-services .cr-card p{font-size:13.5px;line-height:1.5;color:var(--cs-muted);margin:0}
/* WHAT WE DO */
#main.credit-services .cr-what{background:var(--cs-blue);display:grid;grid-template-columns:42% minmax(0,1fr);align-items:stretch}
#main.credit-services .cr-what-portrait{position:relative;min-height:clamp(360px,42vw,520px)}
#main.credit-services .cr-what-portrait img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%}
#main.credit-services .cr-what-nameplate{position:absolute;left:18px;bottom:18px;background:#fffaf0;border-radius:10px;padding:12px 18px;box-shadow:0 4px 14px rgba(0,24,61,.12);max-width:calc(100% - 36px)}
#main.credit-services .cr-what-nameplate strong{display:block;font:700 18px/1.2 Georgia,serif;color:var(--cs-navy)}
#main.credit-services .cr-what-nameplate span{font-size:12px;color:var(--cs-navy);letter-spacing:.04em}
#main.credit-services .cr-what-copy{display:flex;flex-direction:column;justify-content:center;padding:clamp(28px,4vw,56px) clamp(28px,4vw,56px);border-left:2px solid var(--cs-gold)}
#main.credit-services .cr-what-pill{display:inline-block;width:fit-content;background:#fff;color:var(--cs-navy);font:700 12px/1 Montserrat,Arial,sans-serif;letter-spacing:2.5px;text-transform:uppercase;padding:8px 16px;border-radius:999px;margin:0 0 22px}
#main.credit-services .cr-what-copy h2{font:600 clamp(30px,4vw,52px)/1.05 "Cormorant Garamond",Georgia,serif;color:var(--cs-navy);margin:0 0 16px;letter-spacing:-.5px}
#main.credit-services .cr-what-copy .cr-what-desc{font-size:clamp(15px,1.4vw,19px);line-height:1.55;color:var(--cs-ink);margin:0 0 24px;max-width:42ch}
#main.credit-services .cr-what-sig{font:italic clamp(26px,3vw,40px)/1.2 "Segoe Script","Brush Script MT",cursive;color:var(--cs-navy);margin:0 0 6px;border-bottom:2px solid var(--cs-gold);width:fit-content;padding-right:14px}
#main.credit-services .cr-what-title{font:700 11px/1 Montserrat,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--cs-navy);margin:0}
/* DIY STEPS */
#main.credit-services .cr-steps-sec{background:#fff;padding:clamp(40px,6vw,72px) clamp(20px,4vw,48px)}
#main.credit-services .cr-steps-inner{max-width:1180px;margin:0 auto}
#main.credit-services .cr-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:0;align-items:stretch}
#main.credit-services .cr-step{background:#fff;border:1px solid var(--cs-line);border-radius:12px;padding:28px 24px;position:relative;display:flex;flex-direction:column;align-items:flex-start}
#main.credit-services .cr-step .cr-step-badge{width:40px;height:40px;border-radius:50%;background:var(--cs-navy);color:#fff;font:700 17px/40px Montserrat,Arial,sans-serif;text-align:center;margin:0 0 16px}
#main.credit-services .cr-step .cr-step-icon{width:30px;height:30px;margin:0 0 14px;color:var(--cs-gold)}
#main.credit-services .cr-step .cr-step-icon svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2}
#main.credit-services .cr-step h3{font:700 19px/1.2 Montserrat,Arial,sans-serif;color:var(--cs-navy);margin:0 0 8px}
#main.credit-services .cr-step p{font-size:14px;line-height:1.5;color:var(--cs-muted);margin:0}
#main.credit-services .cr-steps .cr-step-arrow{position:absolute;top:50%;right:-14px;transform:translateY(-50%);width:28px;height:28px;border-radius:50%;background:#fff;border:1px solid var(--cs-gold);display:flex;align-items:center;justify-content:center;color:var(--cs-gold);font-size:14px;z-index:2}
/* WHY CHOOSE */
#main.credit-services .cr-why{background:#fff;padding:clamp(40px,6vw,72px) clamp(20px,4vw,48px)}
#main.credit-services .cr-why-inner{max-width:1180px;margin:0 auto}
#main.credit-services .cr-why-layout{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:36px;align-items:stretch}
#main.credit-services .cr-why-cols{display:grid;grid-template-columns:repeat(4,1fr)}
#main.credit-services .cr-why-item{padding:0 18px;border-left:1px solid var(--cs-line)}
#main.credit-services .cr-why-item:first-child{border-left:0;padding-left:0}
#main.credit-services .cr-why-item .cr-why-icon{width:34px;height:34px;margin:0 0 14px;color:var(--cs-navy)}
#main.credit-services .cr-why-item .cr-why-icon svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2}
#main.credit-services .cr-why-item h3{font:700 16px/1.25 Montserrat,Arial,sans-serif;color:var(--cs-navy);margin:0 0 8px}
#main.credit-services .cr-why-item p{font-size:13px;line-height:1.5;color:var(--cs-muted);margin:0}
#main.credit-services .cr-why-item .cr-why-price{font:700 18px/1 Montserrat,Arial,sans-serif;color:var(--cs-navy);margin:0 0 6px}
#main.credit-services .cr-prefer{background:var(--cs-blue);border-radius:14px;padding:30px 26px;display:flex;flex-direction:column;justify-content:center;text-align:center}
#main.credit-services .cr-prefer h3{font:600 clamp(22px,2.4vw,30px)/1.15 "Cormorant Garamond",Georgia,serif;color:var(--cs-navy);margin:0 0 12px}
#main.credit-services .cr-prefer p{font-size:14px;line-height:1.5;color:var(--cs-ink);margin:0 0 22px}
#main.credit-services .cr-prefer-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:fit-content;margin:0 auto;background:var(--cs-navy);color:#fff;font:700 14px/1 Montserrat,Arial,sans-serif;padding:14px 24px;border-radius:8px;text-decoration:none;transition:background .2s ease}
#main.credit-services .cr-prefer-btn:hover{background:#002a5e}
/* RESOURCE LIBRARY */
#main.credit-services .cr-resource{background:#fff;padding:clamp(40px,6vw,72px) clamp(20px,4vw,48px)}
#main.credit-services .cr-resource-inner{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}
#main.credit-services .cr-resource-photo{border-radius:14px;overflow:hidden;box-shadow:0 10px 30px rgba(0,24,61,.12)}
#main.credit-services .cr-resource-photo img{display:block;width:100%;height:auto}
#main.credit-services .cr-resource-copy h2{font:600 clamp(26px,3.2vw,40px)/1.1 "Cormorant Garamond",Georgia,serif;color:var(--cs-navy);margin:0 0 14px}
#main.credit-services .cr-resource-copy h2 em{font-style:italic}
#main.credit-services .cr-resource-copy p{font-size:15px;line-height:1.55;color:var(--cs-muted);margin:0 0 22px}
#main.credit-services .cr-resource-btn{display:inline-flex;align-items:center;gap:8px;background:var(--cs-navy);color:#fff;font:700 15px/1 Montserrat,Arial,sans-serif;padding:14px 28px;border-radius:8px;text-decoration:none;margin:0 0 24px;transition:background .2s ease}
#main.credit-services .cr-resource-btn:hover{background:#002a5e}
#main.credit-services .cr-faq-cards{display:grid;grid-template-columns:1fr 1fr;gap:16px}
#main.credit-services .cr-faq-card{display:block;border:1px solid var(--cs-line);border-radius:10px;padding:18px;text-decoration:none;color:inherit;transition:border-color .2s ease,box-shadow .2s ease}
#main.credit-services .cr-faq-card:hover{border-color:var(--cs-gold);box-shadow:0 6px 18px rgba(0,24,61,.08)}
#main.credit-services .cr-faq-card strong{display:block;font:700 15px/1.2 Montserrat,Arial,sans-serif;color:var(--cs-navy);margin:0 0 6px}
#main.credit-services .cr-faq-card span{font-size:12.5px;color:var(--cs-muted);line-height:1.4}
/* CLOSING */
#main.credit-services .cr-closing{background:var(--cs-navy);color:#fff;padding:clamp(48px,7vw,88px) 24px;text-align:center}
#main.credit-services .cr-closing-inner{max-width:720px;margin:0 auto}
#main.credit-services .cr-closing h2{font:600 clamp(30px,4vw,52px)/1.1 "Cormorant Garamond",Georgia,serif;color:#fff;margin:0 0 16px}
#main.credit-services .cr-closing h2 em{font-style:italic}
#main.credit-services .cr-closing p{font-size:clamp(15px,1.4vw,18px);line-height:1.55;color:#cdd8e6;margin:0 0 28px}
#main.credit-services .cr-closing-btn{display:inline-flex;align-items:center;gap:8px;background:#fff;color:var(--cs-navy);font:700 15px/1 Montserrat,Arial,sans-serif;padding:15px 30px;border-radius:8px;text-decoration:none;transition:background .2s ease,transform .2s ease}
#main.credit-services .cr-closing-btn:hover{background:#f0f0f0;transform:translateY(-2px)}
#main.credit-services .cr-closing-note{font-size:12px;color:#8aa0b8;margin:18px 0 0;line-height:1.5}
/* RESPONSIVE */
@media(max-width:900px){
#main.credit-services .cr-cards{grid-template-columns:repeat(2,1fr)}
#main.credit-services .cr-why-layout{grid-template-columns:1fr}
#main.credit-services .cr-why-cols{grid-template-columns:repeat(2,1fr);gap:24px 0}
#main.credit-services .cr-why-item{border-left:0;padding-left:0}
#main.credit-services .cr-resource-inner{grid-template-columns:1fr}
}
@media(max-width:760px){
#main.credit-services .cr-hero{grid-template-columns:1fr;min-height:0}
#main.credit-services .cr-hero-photo{min-height:clamp(220px,60vw,340px);position:relative}
#main.credit-services .cr-what{grid-template-columns:1fr}
#main.credit-services .cr-what-portrait{min-height:clamp(300px,70vw,420px)}
#main.credit-services .cr-what-copy{border-left:0;border-top:2px solid var(--cs-gold)}
#main.credit-services .cr-steps{grid-template-columns:1fr;gap:16px}
#main.credit-services .cr-steps .cr-step-arrow{display:none}
#main.credit-services .cr-cards{grid-template-columns:1fr}
#main.credit-services .cr-why-cols{grid-template-columns:1fr}
#main.credit-services .cr-faq-cards{grid-template-columns:1fr}
#main.credit-services .cr-sec-head .rule{flex:0 0 30px}
#main.credit-services .cr-sec-head h2{white-space:normal}
}
</style>

<section class="cr-hero" aria-labelledby="credit-title">
<div class="cr-hero-copy">
<span class="cr-hero-pill">CREDIT RESOURCES</span>
<h1 id="credit-title">Take Control of Your Credit <em>On Your Terms.</em></h1>
<p>Explore credit restoration, DIY tools, and resources to help you prepare for what${Q}s next.</p>
<a class="cr-hero-btn" href="#credit-pathways">Explore Credit Services <span aria-hidden="true">&rarr;</span></a>
</div>
<div class="cr-hero-photo"><img src="https://vibe.filesafe.space/1795100135767119492/assets/03bb9aa2-382c-4008-9175-0519ecb41851.webp" alt="Deneshia in a blue blazer at her office desk" width="1680" height="672" fetchpriority="high"></div>
</section>

<section class="cr-pathways" id="credit-pathways" aria-label="Credit services">
<div class="cr-pathways-inner">
<div class="cr-sec-head"><span class="rule"></span><h2>Where Do You Want to Start?</h2><span class="rule"></span></div>
<div class="cr-cards">
<a class="cr-card" href="https://downrightausomewealth.com/cro-8784">
<span class="cr-card-icon"><svg viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V5l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg></span>
<span class="cr-card-arrow">&rarr;</span>
<h3>Full-Service Credit Restoration</h3>
<p>Professional support to review your credit.</p>
</a>
<a class="cr-card" href="/credit-repair.html">
<span class="cr-card-icon"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/><path d="M16 17l3 3 4-4"/></svg></span>
<span class="cr-card-arrow">&rarr;</span>
<h3>DIY Credit Repair</h3>
<p>Tools and guidance to do it yourself.</p>
</a>
<a class="cr-card" href="https://downrightausomewealth.com/cro-8784">
<span class="cr-card-icon"><svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg></span>
<span class="cr-card-arrow">&rarr;</span>
<h3>Homebuyer Credit Readiness</h3>
<p>Get mortgage-ready, step by step.</p>
</a>
<a class="cr-card" href="https://downrightausomewealth.com/cro-8784">
<span class="cr-card-icon"><svg viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 12h8M8 8h5"/></svg></span>
<span class="cr-card-arrow">&rarr;</span>
<h3>Credit Coaching</h3>
<p>Talk through your goals and next steps.</p>
</a>
</div>
</div>
</section>

<section class="cr-what" aria-labelledby="dra-founder-heading">
<div class="cr-what-portrait">
<img src="/assets/portrait.webp" alt="Deneshia Renee, founder of DRA Tax & Financial Solutions">
<div class="cr-what-nameplate"><strong>Deneshia Renee</strong><span>Founder, DRA Tax & Financial Solutions</span></div>
</div>
<div class="cr-what-copy">
<span class="cr-what-pill">What We Do</span>
<h2 id="dra-founder-heading">Credit guidance without judgment.</h2>
<p class="cr-what-desc">I${Q}ll help you understand your credit and figure out where to start.</p>
<p class="cr-what-sig" aria-hidden="true">Deneshia Renee</p>
<p class="cr-what-title" aria-hidden="true">Founder, DRA Tax & Financial Solutions</p>
</div>
</section>

<section class="cr-steps-sec">
<div class="cr-steps-inner">
<div class="cr-sec-head"><span class="rule"></span><h2>How Our DIY Program Works</h2><span class="rule"></span></div>
<div class="cr-steps">
<div class="cr-step">
<span class="cr-step-badge">1</span>
<span class="cr-step-icon"><svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h6v18H6a2 2 0 0 1-2-2V5Z"/><path d="M20 5a2 2 0 0 0-2-2h-6v18h6a2 2 0 0 0 2-2V5Z"/></svg></span>
<h3>Learn</h3>
<p>Understand the credit process, your rights, and what${Q}s possible.</p>
</div>
<span class="cr-step-arrow">&rarr;</span>
<div class="cr-step">
<span class="cr-step-badge">2</span>
<span class="cr-step-icon"><svg viewBox="0 0 24 24"><path d="M9 4h6a2 2 0 0 1 2 2v14H7V6a2 2 0 0 1 2-2Z"/><path d="M9 4v0a2 2 0 0 0-2 2M15 4a2 2 0 0 1 2 2M9 9h6M9 13h6"/></svg></span>
<h3>Plan</h3>
<p>Get a personalized action plan with clear steps and the right tools.</p>
</div>
<span class="cr-step-arrow">&rarr;</span>
<div class="cr-step">
<span class="cr-step-badge">3</span>
<span class="cr-step-icon"><svg viewBox="0 0 24 24"><path d="M5 13c4-7 10-7 14 0M12 2v3M5 20l-2 2M19 20l2 2M9 20h6"/><path d="M12 13v7"/></svg></span>
<h3>Take Action</h3>
<p>Use the tools and guidance to dispute, update, and build stronger credit.</p>
</div>
</div>
</div>
</section>

<section class="cr-why" aria-labelledby="dra-why-heading">
<div class="cr-why-inner">
<div class="cr-sec-head"><span class="rule"></span><h2 id="dra-why-heading">Why Choose DIY Credit Repair?</h2><span class="rule"></span></div>
<div class="cr-why-layout">
<div class="cr-why-cols">
<div class="cr-why-item">
<span class="cr-why-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span>
<h3>Keep More of Your Money</h3>
<p>A budget-friendly way to take control of your credit.</p>
</div>
<div class="cr-why-item">
<span class="cr-why-icon"><svg viewBox="0 0 24 24"><path d="M12 3 2 8l10 5 10-5-10-5Z"/><path d="M6 11v5c0 2 3 4 6 4s6-2 6-4v-5"/></svg></span>
<h3>Learn It, Own It</h3>
<p>Gain knowledge and confidence you can use for life.</p>
</div>
<div class="cr-why-item">
<span class="cr-why-icon"><svg viewBox="0 0 24 24"><path d="M3 12h4l3 7 4-14 3 7h4"/></svg></span>
<h3>A Clear Path, Step by Step</h3>
<p>No guesswork &mdash; just a simple, proven process to follow.</p>
</div>
<div class="cr-why-item">
<span class="cr-why-icon"><svg viewBox="0 0 24 24"><path d="M20 12V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v5M4 12h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z"/><path d="M9 7h6"/></svg></span>
<h3>Start DIY Kit for $77/Mo</h3>
<p class="cr-why-price">$77/month</p>
<p>Get access to the tools, resources, and guidance you need to get started today.</p>
</div>
</div>
<div class="cr-prefer">
<h3>Prefer We Handle It All For You?</h3>
<p>Let our team take care of the credit restoration process from start to finish.</p>
<a class="cr-prefer-btn" href="/full-service-credit-repair.html">Explore Full-Service Credit Restoration <span aria-hidden="true">&rarr;</span></a>
</div>
</div>
</div>
</section>

<section class="cr-resource" aria-labelledby="dra-resource-title">
<div class="cr-resource-inner">
<div class="cr-resource-photo"><img src="https://vibe.filesafe.space/1795100135767119492/assets/6f75af26-4c28-475f-a1f0-9941ef8f7535.webp" alt="Books, a laptop, and a plant on a desk" width="680" height="453" loading="lazy"></div>
<div class="cr-resource-copy">
<h2 id="dra-resource-title">Explore Our <em>Resource Library</em></h2>
<p>Find guides, tools, and resources to work on your credit at your own pace.</p>
<a class="cr-resource-btn" href="/resources.html">Browse the DIY Library <span aria-hidden="true">&rarr;</span></a>
<div class="cr-faq-cards">
<a class="cr-faq-card" href="/faqs.html"><strong>Credit FAQs</strong><span>Answers to common credit questions.</span></a>
<a class="cr-faq-card" href="https://www.irs.gov/faqs" target="_blank" rel="noopener"><strong>IRS Tax FAQs</strong><span>Official IRS frequently asked questions.</span></a>
</div>
</div>
</div>
</section>

<section class="cr-closing" id="closing" aria-labelledby="credit-next">
<div class="cr-closing-inner">
<h2 id="credit-next">Your Credit Journey <em>Starts Here.</em></h2>
<p>Get a clearer picture of your credit and decide what to work on next.</p>
<a class="cr-closing-btn" href="https://app.myfreescorenow.com/enroll/B02A8436?s=MXxmYWxzZQ%3D%3D" target="_blank" rel="noopener">Get a Free Credit Analysis <span aria-hidden="true">&rarr;</span></a>
<p class="cr-closing-note">Opens MyFreeScoreNow enrollment. The provider lists a $19.95 monthly membership fee. Review its terms before enrolling.</p>
</div>
</section>
`;

// Reassemble: html before main inner + newMainInner + html after </main>
const newHtml = html.slice(0, mainInnerStart) + newMainInner + html.slice(mainCloseIdx);

// Write back into the file
const newFile = s.slice(0, htmlStart) + newHtml + s.slice(closeQuote);
fs.writeFileSync(file, newFile, "utf8");

// Verify
const v = fs.readFileSync(file, "utf8");
const vStart = v.indexOf('"credit-resources":');
const vEnd = v.indexOf('"tax-mentorship":');
const vBlock = v.slice(vStart, vEnd);
console.log("cr-hero present:", vBlock.includes("cr-hero"));
console.log("CREDIT RESOURCES pill present:", vBlock.includes("cr-hero-pill"));
console.log("navy headline color:", vBlock.includes("color:var(--cs-navy)"));
console.log("navy hero btn:", vBlock.includes("background:var(--cs-navy);color:#fff;font:700 15px"));
console.log("pathways white cards:", vBlock.includes("background:#fff;border:1px solid var(--cs-line);border-radius:12px;padding:24px"));
console.log("what we do light blue:", vBlock.includes("background:var(--cs-blue)"));
console.log("what we do pill:", vBlock.includes("cr-what-pill"));
console.log("gold divider:", vBlock.includes("border-left:2px solid var(--cs-gold)"));
console.log("portrait.webp:", vBlock.includes("/assets/portrait.webp"));
console.log("Credit Repair Services section removed:", !vBlock.includes("Credit Repair Services."));
console.log("720 gauge removed:", !vBlock.includes("720"));
console.log("dra-conv removed:", !vBlock.includes("dra-conv"));
console.log("diy steps 3 cards:", vBlock.includes("cr-steps"));
console.log("why choose 4 items:", vBlock.includes("cr-why-item"));
console.log("prefer light blue:", vBlock.includes("background:var(--cs-blue);border-radius:14px"));
console.log("prefer navy btn:", vBlock.includes("cr-prefer-btn"));
console.log("resource white bg:", vBlock.includes("background:#fff;padding:clamp(40px,6vw,72px)"));
console.log("resource navy btn:", vBlock.includes("cr-resource-btn"));
console.log("closing navy:", vBlock.includes("background:var(--cs-navy);color:#fff;padding:clamp(48px"));
console.log("closing white btn:", vBlock.includes("background:#fff;color:var(--cs-navy)"));
console.log("no house photo in closing:", !vBlock.includes("dfbe49cf-8b16-4911-b2fb-7ecb4be00389.webp"));
console.log("header intact:", vBlock.includes("dra-unified-nav"));
console.log("Let's Talk intact:", vBlock.includes("Let\\'s Talk"));
console.log("footer intact:", vBlock.includes("footer-compact"));
console.log("phone intact:", vBlock.includes("470-516-1141"));
console.log("email intact:", vBlock.includes("admin@downrightausomewealth.com"));
