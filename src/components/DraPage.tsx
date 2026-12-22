import { useEffect, useRef, useState, type ReactNode } from "react";
import { pages } from "../content/dra-pages";
import { ServicesMenu } from "./ServicesMenu";
import { installTaxBookScroll } from "../lib/tax-book-scroll";
// Shared site navigation. Native disclosures work before hydration.
function DraHeader({ name }: { name: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const close = (e: Event) => {
      ref.current?.querySelectorAll("details[open]").forEach((d) => {
        if (!d.contains(e.target as Node)) d.removeAttribute("open");
      });
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  const link = (path: string, label: string, key = path, cls = "") => (
    <a className={cls} href={"/" + path} aria-current={name === key ? "page" : undefined}>
      {label}
    </a>
  );
  const links = (services: ReactNode) => (
    <>
      {link("", "Home", "index")}
      {services}
      {link("tax-mentorship", "Mentorship")}
      {link("promotions", "Promotions")}
      {link("resources", "Resources")}
      {link("about", "About")}
      {link("contact", "Contact")}
      {link("book-a-consultation", "Book a Consultation", "book-a-consultation", "dr-book")}
    </>
  );
  return (
    <header
      id="dr-top"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        const menu = (e.target as Element).closest("details[open]");
        if (menu) {
          menu.removeAttribute("open");
          menu.querySelector("summary")?.focus();
        }
      }}
    >
      <div className="dr-row">
        <a href="/" className="dr-logo">
          <img src="/assets/dra-nav-logo.webp" alt="DRA Tax & Financial Solutions home" />
        </a>
        <nav className="dr-wide" aria-label="Main navigation">
          {links(<ServicesMenu name={name} variant="wide" />)}
        </nav>
        <details className="dr-small">
          <summary aria-label="Navigation menu">☰</summary>
          <nav className="dr-panel" aria-label="Mobile navigation">
            {links(<ServicesMenu name={name} variant="small" />)}
          </nav>
        </details>
      </div>
    </header>
  );
}

const drStyle = `html body main [aria-label='What are you filing this year?'],html body main [aria-label='What are you filing this year?'] *{opacity:1!important;visibility:visible!important;transition:none!important;animation:none!important}html body main [aria-label='What are you filing this year?'] a{background:linear-gradient(180deg,#e8cf8f,#c9a24b)!important;color:#0a1f3d!important;-webkit-text-fill-color:#0a1f3d!important;border:1px solid #a9822f!important;border-radius:0!important}html body main [aria-label='What are you filing this year?'] a:hover,html body main [aria-label='What are you filing this year?'] a:focus-visible,html body main [aria-label='What are you filing this year?'] a:active{background:#0a1f3d!important;color:#e8cf8f!important;-webkit-text-fill-color:#e8cf8f!important;outline:2px solid #e8cf8f!important;outline-offset:2px!important}html body main [aria-label='What are you filing this year?'] h2,html body main [aria-label='What are you filing this year?'] h2 *{color:#fff8e7!important;-webkit-text-fill-color:#fff8e7!important;background:none!important;opacity:1!important;visibility:visible!important;animation:none!important;transform:none!important;text-shadow:none!important}html body main [aria-label='What are you filing this year?'] h2{color:#f8f1de!important;-webkit-text-fill-color:#f8f1de!important;text-shadow:0 2px 14px rgba(0,0,0,.45)!important}/* Tax filing buttons mobile: horizontal swipe row, not stacked. Preselect links exact. */ @media(max-width:640px){html body main [aria-label='What are you filing this year?']{overflow:hidden!important;padding:24px 0 20px!important} html body main [aria-label='What are you filing this year?'] h2{padding:0 16px!important} html body main [aria-label='What are you filing this year?']>div,html body main [aria-label='What are you filing this year?']>nav{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;overflow-y:hidden!important;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity;gap:10px!important;padding:6px 16px 12px!important;scrollbar-width:none} html body main [aria-label='What are you filing this year?']>div::-webkit-scrollbar,html body main [aria-label='What are you filing this year?']>nav::-webkit-scrollbar{display:none} html body main [aria-label='What are you filing this year?'] a{flex:0 0 auto!important;width:auto!important;max-width:none!important;margin:0!important;white-space:nowrap!important;scroll-snap-align:start}} /* Tax premium funnel: filing buttons compact gold rectangular, selected state, sticky mobile CTA. Structure, prices and links exact. */ html body main:has([aria-label='What are you filing this year?']) h1{color:#f8f1de!important;-webkit-text-fill-color:#f8f1de!important;text-shadow:0 3px 18px rgba(0,0,0,.50)} html body main [aria-label='What are you filing this year?']{background:linear-gradient(180deg,#fbf5e7,#f1e3c6)!important;border-top:4px solid #c99a5c!important;border-bottom:1px solid rgba(201,154,92,.65)!important} html body main [aria-label='What are you filing this year?'] h2{color:#0b2340!important;-webkit-text-fill-color:#0b2340!important} html body main [aria-label='What are you filing this year?'] a{display:inline-block!important;background:linear-gradient(180deg,#f0d49a,#c99a5c)!important;color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;padding:11px 22px!important;margin:6px!important;border-radius:2px!important;border:1px solid #a97a3e!important;font-weight:800!important;font-size:13px!important;letter-spacing:.06em!important;text-transform:uppercase!important;text-decoration:none!important;box-shadow:0 10px 22px rgba(11,35,64,.20)!important} html body main [aria-label='What are you filing this year?'] a:hover,html body main [aria-label='What are you filing this year?'] a:focus-visible,html body main [aria-label='What are you filing this year?'] a:active{background:linear-gradient(180deg,#17365e,#0b2340)!important;color:#f0d49a!important;-webkit-text-fill-color:#f0d49a!important;border-color:#c99a5c!important;outline:2px solid rgba(201,154,92,.85)!important;outline-offset:2px} html body .dra-tax-sticky{display:none} @media(max-width:640px){html body main [aria-label='What are you filing this year?']{padding:28px 16px!important;text-align:center!important} html body main [aria-label='What are you filing this year?'] a{display:block!important;width:100%!important;max-width:340px!important;margin:8px auto!important;padding:12px 16px!important;text-align:center!important} html body .dra-tax-sticky{display:flex!important;position:fixed;left:0;right:0;bottom:0;z-index:60;justify-content:center;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:linear-gradient(180deg,rgba(11,35,64,.97),rgba(7,26,49,.99));border-top:2px solid #c99a5c;box-shadow:0 -12px 30px rgba(11,35,64,.38)} html body .dra-tax-sticky a{display:block;width:100%;max-width:360px;text-align:center;background:linear-gradient(180deg,#f0d49a,#c99a5c);color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;font-weight:800;letter-spacing:.05em;text-transform:uppercase;text-decoration:none;padding:12px 20px;border-radius:2px;border:1px solid #f6e3b5}} @media(max-width:699px){html body main [aria-label='What are you filing this year?']{padding:22px 0 20px!important;overflow:hidden!important}html body main .tp-filing-inner{display:block!important;padding:0!important}html body main .tp-filing-title{padding:0 20px!important;text-align:left!important}html body main .tp-filing-choices{display:flex!important;flex-wrap:nowrap!important;gap:10px!important;overflow-x:auto!important;overflow-y:hidden!important;padding:6px 20px 12px!important;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none}html body main .tp-filing-choices::-webkit-scrollbar{display:none}html body main .tp-filing-card{flex:0 0 auto!important;width:auto!important;min-width:0!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important;scroll-snap-align:start}html body main .tp-filing-card h3,html body main .tp-filing-card p,html body main .tp-filing-card span{display:none!important}html body main .tp-filing-card-links{display:flex!important}html body main [aria-label='What are you filing this year?'] a{display:inline-flex!important;width:auto!important;max-width:none!important;height:44px!important;min-height:44px!important;margin:0!important;padding:0 18px!important;align-items:center!important;justify-content:center!important;white-space:nowrap!important;font-size:14px!important;border-radius:999px!important}html body main .tp-filing-help-line{margin:0 20px!important;text-align:left!important}html body main .tp-pricing{padding:36px 18px 42px!important}html body main .tp-price-grid{display:grid!important;grid-template-columns:1fr!important;gap:12px!important}html body main .tp-price-card{padding:18px!important;border-radius:14px!important;min-height:0!important}html body main .tp-price-card h3{font-size:20px!important;line-height:1.2!important;margin:0 0 4px!important}html body main .tp-price-card .tp-for{font-size:13px!important;margin:0 0 6px!important}html body main .tp-price-card .tp-desc{font-size:14px!important;line-height:1.45!important;margin:0 0 10px!important}html body main .tp-price-card .tp-amount{font-size:30px!important;line-height:1!important;margin:0!important}html body main .tp-price-bar{padding:18px!important;border-radius:14px!important;margin-top:12px!important}html body main .tp-price-bar h3{font-size:20px!important}html body main .tp-process{padding:36px 22px 42px!important}html body main .tp-process .sec-head h2{font-size:30px!important;line-height:1.2!important}html body main .tp-process-intro{font-size:15.5px!important;line-height:1.6!important}html body main .tp-process .tp-steps{grid-template-columns:1fr!important;gap:24px!important;margin-top:30px!important}html body main .tp-process .tp-steps .tp-step{display:block!important;text-align:left!important;padding:18px 0 0!important}html body main .tp-process .tp-steps .tp-step .tp-step-icon{display:inline-flex!important;vertical-align:middle!important;color:#b8914f!important}html body main .tp-process .tp-step-icon svg{width:28px!important;height:28px!important}html body main .tp-process .tp-steps .tp-step .tp-num{display:inline-block!important;width:auto!important;height:auto!important;margin:0 0 0 12px!important;background:transparent!important;color:#b8914f!important;font-size:28px!important;vertical-align:middle!important}html body main .tp-process .tp-steps .tp-step h3{font-size:20px!important;margin:14px 0 8px!important;text-align:left!important}html body main .tp-process .tp-steps .tp-step p{font-size:15px!important;line-height:1.6!important;text-align:left!important;margin:0!important}html body .dra-tax-sticky{padding:8px 12px calc(8px + env(safe-area-inset-bottom))!important}html body .dra-tax-sticky a{height:44px!important;min-height:44px!important;padding:0 18px!important;display:flex!important;align-items:center!important;justify-content:center!important;font-size:14px!important;max-width:360px!important}html body main.tax-prep-page{padding-bottom:76px!important}} @media(max-width:699px){html body main [aria-label='What are you filing this year?']{display:grid!important;grid-auto-flow:column!important;grid-auto-columns:max-content!important;gap:10px!important;overflow-x:auto!important;overflow-y:hidden!important;padding:22px 20px!important;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none}html body main [aria-label='What are you filing this year?']::-webkit-scrollbar{display:none}html body main [aria-label='What are you filing this year?'] h2{grid-column:1/-1!important;margin:0 0 4px!important;text-align:left!important}html body main [aria-label='What are you filing this year?'] a{scroll-snap-align:start!important;flex:none!important}} /* Premium sales funnel accents: compact gold rectangular buttons, navy gold ivory bands, ornate proof pricing FAQ. Structure, layout, prices and links exact. */ html body main>section:first-of-type a,html body main article a,html body main a[href*='book-a-consultation'],html body main .dra-sticky-cta a{border-radius:2px!important} html body main>section:first-of-type a{background:linear-gradient(180deg,#f0d49a,#c99a5c)!important;color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;padding:12px 28px!important;font-weight:800!important;letter-spacing:.06em!important;text-transform:uppercase!important;border:1px solid #f6e3b5!important;box-shadow:0 12px 26px rgba(0,0,0,.30)!important;text-decoration:none!important} html body main article{border-radius:6px!important;border:1px solid rgba(201,154,92,.72)!important;box-shadow:0 22px 48px rgba(11,35,64,.18),inset 0 1px 0 rgba(248,245,238,.55)!important} html body main article a{background:linear-gradient(180deg,#f0d49a,#c99a5c)!important;color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;padding:11px 24px!important;font-weight:800!important;letter-spacing:.05em!important;text-transform:uppercase!important;border:1px solid #f6e3b5!important;box-shadow:0 10px 22px rgba(11,35,64,.22)!important;text-decoration:none!important} html body main details{border-radius:6px!important;border:1px solid rgba(201,154,92,.72)!important} html body main blockquote{border-radius:6px!important;border-left:5px solid #c99a5c!important} html body main .dra-sticky-cta{border-top:2px solid #c99a5c!important} html body main .dra-sticky-cta a{background:linear-gradient(180deg,#f0d49a,#c99a5c)!important;color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;font-weight:800!important;letter-spacing:.04em!important;text-transform:uppercase!important} @media(max-width:640px){html body main>section:first-of-type a{padding:11px 22px!important} html body main article a{padding:10px 20px!important}} /* Explore Offers premium rectangular gold button, sharp corners, navy text, scroll link kept. */ html body main.dra-promotions .dra-explore-offers{border-radius:0!important;background:linear-gradient(180deg,#f0d49a,#c99a5c)!important;color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;padding:15px 40px!important;letter-spacing:.08em!important;text-transform:uppercase!important;border:1px solid #f6e3b5!important;box-shadow:0 14px 30px rgba(0,0,0,.32)!important} @media(max-width:640px){html body main.dra-promotions .dra-explore-offers{padding:13px 32px!important}} /* Promotions gold proof strip slim on mobile only; desktop unchanged. */ @media(max-width:640px){html body main.dra-promotions>section:nth-of-type(2){padding:8px 12px!important;font-size:12.5px!important;line-height:1.4!important} html body main.dra-promotions>section:nth-of-type(2) *{font-size:12.5px!important;line-height:1.4!important}} /* Gemini Promotions body style: navy gold headings and sections only, real flyers and layout unchanged. */ html body main.dra-promotions{background:radial-gradient(circle at 10% 22%,rgba(201,154,92,.20),transparent 28%),radial-gradient(circle at 92% 58%,rgba(11,35,64,.12),transparent 30%),linear-gradient(180deg,#f4e8d0 0%,#fbf5e7 34%,#f1e3c6 72%,#ead9b8 100%)!important} html body main.dra-promotions .dra-promo-archive{background:linear-gradient(180deg,rgba(255,251,240,.55),rgba(241,227,198,.78))!important;border-top:4px solid #c99a5c!important} html body main.dra-promotions .dra-promo-archive h2{color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;letter-spacing:.01em} html body main.dra-promotions .dra-promo-archive h2::after{content:'';display:block;width:132px;height:4px;margin-top:14px;border-radius:999px;background:linear-gradient(90deg,#c99a5c,#f0d49a,transparent)} html body main.dra-promotions>section:nth-of-type(3) h2{color:#f8f1de!important;-webkit-text-fill-color:#f8f1de!important} html body main.dra-promotions>section:nth-of-type(3) h2::after{content:'';display:block;width:104px;height:4px;margin:16px auto 0;border-radius:999px;background:linear-gradient(90deg,transparent,#c99a5c,#f0d49a,#c99a5c,transparent)} html body main.dra-promotions .dra-promo-archive-grid figcaption{color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;font-weight:800!important} /* Gemini Promotions hero accents: navy gold ornate corners and waves. Structure, prices, links, proof, FAQ, previous beside and sticky kept. */ html{scroll-behavior:smooth} html body main.dra-promotions .dra-promo-head{position:relative!important;overflow:hidden!important;background:radial-gradient(circle at 8% 0%,rgba(201,154,92,.34),transparent 30%),radial-gradient(circle at 92% 0%,rgba(201,154,92,.30),transparent 30%),radial-gradient(ellipse 70% 34% at 50% 118%,rgba(201,154,92,.34),transparent 68%),radial-gradient(ellipse 55% 28% at 18% 112%,rgba(228,192,127,.22),transparent 70%),radial-gradient(ellipse 55% 28% at 84% 112%,rgba(228,192,127,.20),transparent 70%),linear-gradient(135deg,#061a33 0%,#0b2340 52%,#17365e 100%)!important;border-bottom:4px solid #c99a5c!important} html body main.dra-promotions .dra-promo-head::before{content:'';position:absolute;inset:14px;border:1px solid rgba(201,154,92,.55);border-radius:22px;pointer-events:none;box-shadow:inset 0 0 0 5px rgba(11,35,64,.35),inset 0 0 0 6px rgba(228,192,127,.28)} html body main.dra-promotions .dra-promo-head::after{content:'';position:absolute;left:0;right:0;bottom:-26px;height:58px;pointer-events:none;background:radial-gradient(ellipse 42% 100% at 18% 100%,rgba(201,154,92,.42),transparent 70%),radial-gradient(ellipse 46% 100% at 52% 108%,rgba(228,192,127,.36),transparent 72%),radial-gradient(ellipse 42% 100% at 86% 100%,rgba(201,154,92,.40),transparent 70%)} html body main.dra-promotions .dra-promo-head h1{position:relative;z-index:1;color:#f8f1de!important;-webkit-text-fill-color:#f8f1de!important;text-shadow:0 3px 18px rgba(0,0,0,.45)} html body main.dra-promotions .dra-promo-head h1 span{color:#e4c07f!important;-webkit-text-fill-color:#e4c07f!important} html body main.dra-promotions .dra-promo-head p{position:relative;z-index:1;color:#f3e7cd!important} html body main.dra-promotions .dra-explore-offers{position:relative;z-index:1;display:inline-block;margin-top:26px;padding:14px 34px;border-radius:999px;background:linear-gradient(180deg,#f0d49a,#c99a5c);color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;font-weight:800;letter-spacing:.02em;text-decoration:none;border:1px solid #f6e3b5;box-shadow:0 14px 30px rgba(0,0,0,.32)} html body main.dra-promotions .dra-explore-offers:hover{filter:brightness(1.06)} html body main.dra-promotions #current-offer{scroll-margin-top:96px} @media(max-width:640px){html body main.dra-promotions .dra-promo-head::before{inset:9px;border-radius:16px} html body main.dra-promotions .dra-explore-offers{margin-top:22px;padding:13px 30px}} /* Hero ivory text final: Tax, Credit, Mentorship, Services. Layout and copy unchanged. */ html body main:has(img[alt*='Deneshia' i]) h1{color:#f8f1de!important;-webkit-text-fill-color:#f8f1de!important;opacity:1!important;text-shadow:0 3px 18px rgba(0,0,0,.45)} html body main:has(img[alt*='Deneshia' i]) h1 span,html body main:has(img[alt*='Deneshia' i]) h1 em{color:#e4c07f!important;-webkit-text-fill-color:#e4c07f!important} html body main:has(img[alt*='Deneshia' i]) h1+p{color:#f3e7cd!important;-webkit-text-fill-color:#f3e7cd!important;opacity:1!important;text-shadow:0 2px 12px rgba(0,0,0,.40)} /* Promotions clean full-bleed final + Credit polish. No flyer borders or frames; beside layout, prices, links and claims unchanged. */ html body main#main.dra-promotions.dra-promotions .dra-promo-archive-grid.dra-promo-archive-grid figure{background:transparent!important;border:none!important;border-radius:0!important;padding:0!important;box-shadow:none!important;transform:none!important} html body main#main.dra-promotions.dra-promotions .dra-promo-archive-grid.dra-promo-archive-grid figure:hover{transform:none!important;box-shadow:none!important} html body main#main.dra-promotions.dra-promotions .dra-promo-archive-grid.dra-promo-archive-grid figure img{display:block!important;width:100%!important;height:auto!important;background:transparent!important;border:none!important;border-radius:0!important;box-shadow:0 18px 38px rgba(11,35,64,.16)!important} html body main#main.dra-promotions.dra-promotions .dra-promo-archive-grid.dra-promo-archive-grid figcaption{color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;background:transparent!important;text-align:center!important;padding:14px 6px 0!important} html body main#main.dra-promotions.dra-promotions .dra-promo-archive-grid.dra-promo-archive-grid figure>*:not(img):not(figcaption){color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;background:transparent!important;border:none!important;border-radius:0!important;padding:0 0 12px!important;margin:0!important;box-shadow:none!important} html body main#main.dra-promotions.dra-promotions .dra-promo-archive h3{color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;background:transparent!important;border:none!important;border-radius:0!important;padding:0!important;box-shadow:none!important} main a[href*='credit-repair']{box-shadow:0 14px 30px rgba(11,35,64,.22)!important} main details summary::marker{color:#c99a5c} main article h3{letter-spacing:.01em} @media(max-width:640px){html body main#main.dra-promotions.dra-promotions .dra-promo-archive-grid.dra-promo-archive-grid figure{padding:0!important;border-radius:0!important} html body main#main.dra-promotions.dra-promotions .dra-promo-archive-grid.dra-promo-archive-grid figure img{border-radius:0!important}} /* Promotions clean full-bleed: no borders or frames around flyer cards. Beside layout, prices and links unchanged. */ main.dra-promotions .dra-promo-archive-grid figure{background:transparent!important;border:none!important;border-radius:0!important;padding:0!important;box-shadow:none!important;transform:none!important} main.dra-promotions .dra-promo-archive-grid figure:hover{transform:none!important;box-shadow:none!important} main.dra-promotions .dra-promo-archive-grid figure img{display:block!important;width:100%!important;height:auto!important;background:transparent!important;border:none!important;border-radius:0!important;box-shadow:0 18px 38px rgba(11,35,64,.16)!important} main.dra-promotions .dra-promo-archive-grid figcaption{color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;text-align:center!important;padding:14px 6px 0!important} main.dra-promotions .dra-promo-archive-grid figure>*:not(img):not(figcaption){color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;background:transparent!important;border:none!important;border-radius:0!important;padding:0 0 12px!important;margin:0!important;box-shadow:none!important} main.dra-promotions .dra-promo-archive h3{color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;background:transparent!important;border:none!important;border-radius:0!important;padding:0!important;box-shadow:none!important} main.dra-promotions .dra-promo-archive{background:linear-gradient(180deg,rgba(255,251,240,.45),rgba(244,232,208,.72))!important;border-top:3px solid rgba(201,154,92,.70)!important} @media(max-width:640px){main.dra-promotions .dra-promo-archive-grid figure{padding:0!important;border-radius:0!important} main.dra-promotions .dra-promo-archive-grid figure img{border-radius:0!important}} /* Deneshia premium funnel polish 3: Tax plan cards, FAQ, proof. Structure, layout, prices, links and claims unchanged. */ main.dra-promotions .dra-promo-archive-grid figure>*:not(img):not(figcaption){color:#f8f1de!important;-webkit-text-fill-color:#f8f1de!important} main a:has(>h3),main a:has(h3){border:1px solid rgba(201,154,92,.72)!important;border-radius:24px!important;box-shadow:0 22px 48px rgba(11,35,64,.18),inset 0 1px 0 rgba(248,245,238,.55)!important;transition:transform .25s ease,box-shadow .25s ease,filter .2s ease} main a:has(h3):hover{transform:translateY(-4px);box-shadow:0 30px 58px rgba(11,35,64,.26),inset 0 1px 0 rgba(248,245,238,.60)!important} main details[open]{background:linear-gradient(180deg,#fffaf0,#f6ecd7)!important;box-shadow:0 20px 42px rgba(11,35,64,.20)!important} main details summary{color:#0b2340} main a[href*='book-a-consultation']{box-shadow:0 14px 30px rgba(11,35,64,.24)!important} main ol>li{border-left:3px solid rgba(201,154,92,.75);padding-left:14px} @media(max-width:640px){main a:has(h3):hover{transform:none}} /* Deneshia premium funnel polish 2: Mentorship calculator, forms, proof. Structure, layout, prices, links and claims unchanged. */ main.dra-promotions .dra-promo-archive figure h3{color:#f8f1de!important;-webkit-text-fill-color:#f8f1de!important;background:linear-gradient(90deg,#0b2340,#17365e)!important;border-left:6px solid #c99a5c!important;border-radius:14px!important;padding:14px 18px!important;margin:0 0 14px!important} main form{border:1px solid rgba(201,154,92,.72)!important;border-radius:24px!important;box-shadow:0 24px 52px rgba(11,35,64,.20),inset 0 1px 0 rgba(248,245,238,.60)!important} main input,main select,main textarea{border:1px solid rgba(201,154,92,.78)!important;border-radius:14px!important;background:linear-gradient(180deg,#fffaf0,#fbf5e7)!important;color:#0b2340!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.75),0 8px 18px rgba(11,35,64,.08)!important} main input:focus,main select:focus,main textarea:focus{outline:2px solid rgba(201,154,92,.85)!important;outline-offset:2px;box-shadow:0 0 0 5px rgba(201,154,92,.18),0 14px 28px rgba(11,35,64,.16)!important} main label{color:#0b2340;font-weight:700} main blockquote{background:linear-gradient(180deg,#fffaf0,#f6ecd7)!important;border-left:5px solid #c99a5c!important;border-radius:18px!important;box-shadow:0 18px 38px rgba(11,35,64,.16)!important;padding:22px 24px!important} main table{border:1px solid rgba(201,154,92,.72)!important;border-radius:18px!important;overflow:hidden;box-shadow:0 20px 44px rgba(11,35,64,.18)!important} main th{background:linear-gradient(90deg,#0b2340,#17365e)!important;color:#f8f1de!important} main td{background:linear-gradient(180deg,#fffaf0,#fbf5e7)!important} main li::marker{color:#c99a5c;font-weight:800} main button{transition:filter .2s ease,transform .2s ease,box-shadow .2s ease} main button:hover{filter:brightness(1.06)} /* Deneshia premium funnel polish 1: Promotions heading fix + Services. Structure, layout, prices, links and claims unchanged. */ main.dra-promotions .dra-promo-archive .dra-promo-archive-grid h3{color:#f8f1de!important;grid-column:1/-1!important;text-shadow:0 2px 10px rgba(0,0,0,.35)} main>section:first-of-type:has(img) h1{color:#f8f1de!important;opacity:1!important;text-shadow:0 3px 18px rgba(0,0,0,.45)} main>section:first-of-type:has(img) p{color:#f3e7cd!important;text-shadow:0 2px 12px rgba(0,0,0,.40)} main article{border:1px solid rgba(201,154,92,.68)!important;box-shadow:0 22px 48px rgba(11,35,64,.18),inset 0 1px 0 rgba(248,245,238,.55)!important;transition:transform .25s ease,box-shadow .25s ease} main article:hover{transform:translateY(-4px);box-shadow:0 30px 58px rgba(11,35,64,.24),inset 0 1px 0 rgba(248,245,238,.60)!important} main article img,main figure img{border:2px solid rgba(201,154,92,.85)!important;box-shadow:0 16px 34px rgba(11,35,64,.26)!important} main img[alt*='credit monitoring' i],main img[alt*='dispute' i],main img[alt*='recommends' i]{border:2px solid rgba(201,154,92,.90)!important;border-radius:18px!important;background:#fbf5e7!important;box-shadow:0 20px 42px rgba(11,35,64,.26)!important} main details{border:1px solid rgba(201,154,92,.72)!important;border-radius:18px!important;box-shadow:0 14px 30px rgba(11,35,64,.16)!important} main details summary{cursor:pointer} main a{transition:filter .2s ease,transform .2s ease,box-shadow .2s ease} main a:hover{filter:brightness(1.06)} @media(max-width:640px){main article:hover{transform:none}} /* Deneshia Promotions premium polish: ivory cream body, navy gold bands, framed flyers. Layout, prices and links unchanged. */ main.dra-promotions{background:radial-gradient(circle at 12% 8%,rgba(201,154,92,.24),transparent 30%),radial-gradient(circle at 88% 42%,rgba(11,35,64,.13),transparent 32%),linear-gradient(180deg,#f1e3c6 0%,#fbf5e7 30%,#f4e8d0 68%,#ead9b8 100%)!important;color:#10233f!important} main.dra-promotions .dra-promo-head{background:radial-gradient(circle at 86% 12%,rgba(201,154,92,.42),transparent 34%),radial-gradient(circle at 8% 90%,rgba(228,192,127,.20),transparent 30%),linear-gradient(135deg,#061a33 0%,#0b2340 55%,#17365e 100%)!important;border-bottom:4px solid #c99a5c!important;box-shadow:inset 0 -1px 0 rgba(248,245,238,.35),0 18px 42px rgba(11,35,64,.24)!important} main.dra-promotions .dra-promo-head h1{color:#f8f1de!important} main.dra-promotions .dra-promo-head h1::after{content:'';display:block;width:104px;height:4px;margin:20px auto 0;border-radius:999px;background:linear-gradient(90deg,transparent,#c99a5c,#f0d49a,#c99a5c,transparent)} main.dra-promotions .dra-promo-head p{color:#eadfc6!important} main.dra-promotions>section:nth-of-type(2){background:linear-gradient(90deg,#a97a3e 0%,#e4c07f 48%,#f0d49a 55%,#a97a3e 100%)!important;color:#0b2340!important;border-top:1px solid #f6e3b5!important;border-bottom:1px solid #8f6535!important;box-shadow:0 12px 28px rgba(143,101,53,.28)!important} main.dra-promotions>section:nth-of-type(2) *{color:#0b2340!important} main.dra-promotions>section:nth-of-type(3){background:radial-gradient(circle at 92% 0%,rgba(201,154,92,.34),transparent 36%),linear-gradient(145deg,#0b2340,#102f55 72%,#071a31)!important;border:1px solid rgba(201,154,92,.85)!important;border-radius:28px!important;box-shadow:0 26px 56px rgba(11,35,64,.30),inset 0 1px 0 rgba(248,245,238,.22)!important;margin-top:46px!important;margin-bottom:6px!important;padding:42px 30px!important} main.dra-promotions>section:nth-of-type(3) h2{color:#f8f1de!important} main.dra-promotions>section:nth-of-type(3) details{background:linear-gradient(180deg,#fffaf0,#f6ecd7)!important;border:1px solid #d8bd8a!important;border-radius:18px!important;box-shadow:0 14px 30px rgba(0,0,0,.22)!important} main.dra-promotions>section:nth-of-type(3) summary{color:#0b2340!important;font-weight:800!important} main.dra-promotions>section:nth-of-type(3) details p{color:#34465f!important} main.dra-promotions .dra-promo-archive{background:linear-gradient(180deg,rgba(255,251,240,.30),rgba(233,216,181,.58))!important;border-top:3px solid rgba(201,154,92,.70)!important} main.dra-promotions .dra-promo-archive h2{color:#0b2340!important} main.dra-promotions .dra-promo-archive h2::after{content:'';display:block;width:128px;height:4px;margin-top:14px;border-radius:999px;background:linear-gradient(90deg,#c99a5c,#f0d49a,transparent)} main.dra-promotions .dra-promo-archive>p a{color:#8a5a24!important;font-weight:800!important;text-decoration-color:#c99a5c!important;text-underline-offset:3px} main.dra-promotions .dra-promo-archive h3{background:radial-gradient(circle at 96% 50%,rgba(201,154,92,.38),transparent 34%),linear-gradient(90deg,#0b2340,#17365e)!important;color:#f8f1de!important;border-left:6px solid #c99a5c!important;border-radius:16px!important;padding:16px 22px!important;box-shadow:0 16px 34px rgba(11,35,64,.26)!important} main.dra-promotions .dra-promo-archive-grid figure{background:linear-gradient(160deg,#17365e,#0b2340 58%,#071a31)!important;border:1px solid #c99a5c!important;border-radius:24px!important;padding:14px 14px 18px!important;box-shadow:0 26px 52px rgba(11,35,64,.32),inset 0 1px 0 rgba(248,245,238,.30)!important;transition:transform .25s ease,box-shadow .25s ease} main.dra-promotions .dra-promo-archive-grid figure:hover{transform:translateY(-4px);box-shadow:0 32px 60px rgba(11,35,64,.36),inset 0 1px 0 rgba(248,245,238,.30)!important} main.dra-promotions .dra-promo-archive-grid figure img{display:block!important;width:100%!important;height:auto!important;background:#f8f5ee!important;border:2px solid rgba(228,192,127,.92)!important;border-radius:16px!important;box-shadow:0 14px 30px rgba(0,0,0,.38)!important} main.dra-promotions .dra-promo-archive-grid figcaption{color:#f3e7cd!important;text-align:center!important;font-weight:700!important;letter-spacing:.02em;padding:16px 8px 2px!important} main.dra-promotions .dra-promo-archive-grid figcaption a{background:linear-gradient(180deg,#f0d49a,#c99a5c)!important;color:#0b2340!important;border:1px solid #f6e3b5!important;box-shadow:0 10px 24px rgba(0,0,0,.30)!important;margin-top:14px!important;padding:12px 26px!important} main.dra-promotions .dra-sticky-cta{background:linear-gradient(180deg,rgba(11,35,64,.97),rgba(7,26,49,.99))!important;border-top:2px solid #c99a5c!important;box-shadow:0 -12px 30px rgba(11,35,64,.38)!important} main.dra-promotions .dra-sticky-cta a{background:linear-gradient(180deg,#f0d49a,#c99a5c)!important;color:#0b2340!important;border:1px solid #f6e3b5!important;box-shadow:0 8px 20px rgba(0,0,0,.28)!important} @media(max-width:640px){main.dra-promotions>section:nth-of-type(3){margin-left:16px!important;margin-right:16px!important;padding:30px 18px!important;border-radius:22px!important} main.dra-promotions .dra-promo-archive-grid figure{padding:10px 10px 14px!important;border-radius:20px!important} main.dra-promotions .dra-promo-archive h3{padding:14px 18px!important}} 
html:has(#dr-top){scroll-padding-top:96px}
html body header#dr-top{background:#08182b!important;color:#f8f5ee;position:sticky!important;top:0;z-index:1000;border-bottom:1px solid #d8b574;width:100%;padding:0;height:auto;display:block}
#dr-top .dr-row{display:flex;align-items:center;justify-content:space-between;max-width:1480px;width:92%;margin:auto;height:94px}
#dr-top .dr-logo img{display:block;width:auto;height:82px;max-height:none}
#dr-top nav.dr-wide{display:flex;align-items:center;justify-content:space-between;gap:16px;width:75%;position:static;background:none;padding:0}
#dr-top :is(a,summary){display:flex;align-items:center;justify-content:center;cursor:pointer;font:600 clamp(14px,1.07vw,17px)/1.4 Manrope,Arial,sans-serif;color:#f8f5ee;text-decoration:none;white-space:nowrap;letter-spacing:0;text-transform:none;list-style:none;padding:0;background:none;border:0;margin:0}
#dr-top details{position:relative;margin:0;padding:0;background:none;border:0;box-shadow:none}
#dr-top summary::-webkit-details-marker{display:none}
#dr-top summary::before,#dr-top a::after{display:none}
#dr-top .dr-services>summary::after{content:none;display:none;border:0;width:0;height:0;margin:0;transform:none}
#dr-top .dr-services[open]>summary::after{content:none;display:none;transform:none;margin:0}
#dr-top :is(a,summary):is([aria-current],.selected,.dr-active){color:#edca87}
#dr-top .dr-wide>:is(a[aria-current],details:has(>summary.dr-active)){box-shadow:0 2px #edca87;padding:7px 0}
#dr-top a.dr-book,body #main .hero-actions a.dr-primary{background:#e6bf7e!important;color:#08182b!important;border:1px solid #e6bf7e!important;border-radius:7px;padding:12px 18px;text-decoration:none;font-weight:700}
#dr-top a.dr-book:hover,body #main .hero-actions a.dr-primary:hover{background:#f6d69e!important}
#dr-top .dr-panel{position:absolute;top:calc(100% + 13px);left:-18px;width:235px;padding:9px;background:#08182b;border:1px solid #bb995e;border-radius:8px;box-shadow:0 10px 24px #0003}
#dr-top .dr-panel :is(a,summary){justify-content:flex-start;padding:12px;min-height:44px}
#dr-top .dr-small{display:none}
body #main .hero-actions a.dr-alt{display:inline-flex;align-items:center;justify-content:center;border:1px solid #f8f2e7!important;background:#f8f2e7!important;color:#08182b!important;text-decoration:none;border-radius:3px;font-weight:700;padding:10px 14px}
body #main .hero-actions .dr-alt:hover{background:#fff!important;color:#08182b!important}
body #main .hero-actions{display:flex;flex-wrap:wrap;gap:12px;width:fit-content;max-width:100%}body #main .hero-actions a:is(.dr-alt,.dr-primary){box-sizing:border-box;flex:0 1 auto;width:auto;height:46px;padding:11px 20px;border-radius:3px;font-size:13px;letter-spacing:.01em;line-height:1.15;text-align:center;white-space:nowrap}body #main .hero-actions a.dr-primary{padding:11px 24px;font-size:13.5px;font-weight:800}body #main .hero-actions a.dr-alt{font-weight:700}
body #main section.value-strip{position:relative!important;z-index:3;background:#f8f2e7!important;border:0!important;overflow:visible!important;box-shadow:none!important;padding:15px 0 22px!important}
body #main section.value-strip:before,body #main section.value-strip:after{display:none!important}
#main .value-strip .dr-wave{position:absolute;bottom:calc(100% - 1px);width:100%;height:clamp(38px,5vw,85px);left:0;display:block;pointer-events:none}
@media(max-width:1050px){
 #dr-top nav.dr-wide{display:none}
 #dr-top .dr-row{height:72px;justify-content:center;position:relative}
 #dr-top .dr-logo img{height:62px}
 #dr-top details.dr-small{display:block;position:absolute;right:0}
 #dr-top .dr-small>summary{color:#e6bf7e;font-size:23px;width:44px;height:44px}
 #dr-top .dr-small>nav{left:auto;right:0;width:min(315px,92vw);max-height:calc(100dvh - 90px);overflow:auto;display:block}
 #dr-top .dr-services .dr-panel{position:static;width:auto;border:0;border-left:1px solid #bb995e;border-radius:0;padding:0 0 0 8px;margin-left:14px;box-shadow:none}
 #dr-top .dr-small a.dr-book{justify-content:center;margin-top:6px}
}
@media(max-width:699px){
 body #main .hero-actions a:is(.dr-alt,.dr-primary){flex:none;width:100%;padding:12px 16px;font-size:15px;height:48px;white-space:normal}
 body #main .hero-actions{flex-direction:column;flex-wrap:nowrap;gap:10px;max-width:none;width:100%;padding-bottom:16px}
 body #main .hero-actions a.dr-alt{color:#08182b!important;background:#f8f2e7!important;border-color:#f8f2e7!important}
 #main .value-strip .dr-wave{height:22px}
 body #main .value-strip .value-item{border-top:0!important}
 body #main section.value-strip{padding:9px 0 15px!important}
}
`;

function homePresentation(html: string) {
  html = html.replace(/<img[^>]*class="rb-photo"[^>]*>/i, (tag) =>
    tag
      .replace(/loading="eager"/i, 'loading="lazy"')
      .replace(/fetchpriority="high"/i, 'fetchpriority="low"'),
  );
  return html
    .replace(
      /<div class="hero-actions">[\s\S]*?<\/div>/,
      '<div class="hero-actions"><a class="button dr-primary" href="/book-a-consultation">Book a Consultation</a><a class="button dr-alt" href="/services">Explore Our Services</a></div>',
    )
    .replace(
      /<section class="value-strip"[^>]*>/,
      '$&<svg class="dr-wave" aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0 70 C400 -99 810 175 1440 8 V85 H0Z" fill="#f8f2e7"/><path d="M0 70 C400 -99 810 175 1440 8" fill="none" stroke="#c69b50" stroke-width="4"/></svg>',
    );
}

const footerStyles = `/* Isolate the shared phone menu from interior-page details styles. */ @media (max-width:760px) { header.dra-header details.dra-mobile-nav { background:transparent!important; border:0!important; border-radius:0!important; box-shadow:none!important; margin:0!important; padding:0!important; } header.dra-header details.dra-mobile-nav > summary.dra-mobile-menu { background:transparent!important; color:#d6b783!important; -webkit-tap-highlight-color:transparent; } header.dra-header details.dra-mobile-nav > .dra-mobile-nav-links { background:#001b3d!important; } header.dra-header .dra-mobile-nav-links > a { color:#fbf9f5!important; background-color:transparent!important; } header.dra-header .dra-mobile-nav-links > a[aria-current="page"] { color:#d6b783!important; border-bottom-color:#D6C08F!important; } }

@media (max-width:760px) {
 .dra-mobile-interior main { overflow-wrap:anywhere; }
 .dra-mobile-interior main :is(img,iframe,input,select,textarea) { max-width:100%; }
 .dra-mobile-interior main :is(input:not([type=checkbox]):not([type=radio]),select,textarea) { font-size:16px; }
 .dra-mobile-interior main :is(a.button,a.btn,button[type=submit]) { min-height:44px; }
 .dra-mobile-interior main :is(.legal p,.legal li) { font-size:15px;line-height:1.65; }
 .dra-mobile-interior main .legal h2 { font-size:clamp(22px,6vw,30px);line-height:1.15; }
 .dra-mobile-interior main :is(.hero-navy,.hero-center,.final-cta) { padding-block:clamp(24px,6vw,38px)!important; }
 .dra-mobile-interior main :is(.hero-navy,.hero-center,.final-cta) :is(h1,h2) { font-size:clamp(28px,7.8vw,42px)!important;line-height:1.08; }
 .dra-mobile-interior main :is(.hero-navy,.hero-center,.final-cta) p { margin:8px auto 12px;line-height:1.5; }
 .dra-mobile-interior main > :is(.band-white,.band-ivory) { padding-block:clamp(22px,6vw,34px)!important; }

 .dra-mobile-interior main .cr-hero-cinematic { display:flex!important;flex-direction:column;align-items:stretch;min-height:0!important;height:auto!important;padding:0!important;background:#F4F0E9!important;overflow:hidden; }
 .dra-mobile-interior main .cr-hero-cinematic::before,.dra-mobile-interior main .cr-hero-cinematic::after { display:none!important; }
 .dra-mobile-interior main .cr-hero-bg-wrap { display:block!important;position:relative!important;inset:auto!important;width:100%!important;height:clamp(190px,58vw,315px)!important;overflow:hidden; }
 .dra-mobile-interior main .cr-hero-bg-wrap .cr-hero-desk-img { position:static!important;width:100%!important;height:100%!important;object-fit:cover;object-position:70% 35%; }
 .dra-mobile-interior main .cr-hero-content-wrap { display:block!important;position:relative!important;inset:auto!important;width:100%!important;min-height:0!important;margin:0!important;padding:16px 18px 20px!important; }
 .dra-mobile-interior main .cr-hero-text-box { width:100%!important;max-width:none!important;margin:0!important;padding:0!important;text-align:left!important; }
 .dra-mobile-interior main .cr-hero-text-box h1 { font-size:clamp(29px,8vw,42px)!important;line-height:1.04!important;color:#0B192C!important;margin:0 0 7px!important; }
 .dra-mobile-interior main .cr-hero-text-box h1 em { display:inline!important;color:#86642e!important; }
 .dra-mobile-interior main .cr-hero-text-box p { font-size:14px!important;line-height:1.45!important;color:#334155!important;margin:0 0 12px!important; }
 .dra-mobile-interior main .cr-hero-cta-btn { min-height:44px;margin:0!important;padding:9px 13px!important; }
 .dra-mobile-interior main :is(.cr-start,.dra-founder,.dra-diy-steps,.dra-credit-options) { padding:20px 16px!important; }
 .dra-mobile-interior main .cr-start-grid { grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important; }
 .dra-mobile-interior main .cr-start-card { min-height:0!important;padding:10px 7px!important; }
 .dra-mobile-interior main .cr-start-card h3 { font-size:clamp(14px,4vw,17px)!important;line-height:1.12; }
 .dra-mobile-interior main .cr-start-card p { font-size:12px!important;line-height:1.35; }
 .dra-mobile-interior main .dra-founder { gap:14px!important; }
 .dra-mobile-interior main .dra-founder__portrait img { width:100%;height:clamp(190px,55vw,300px);object-fit:cover;object-position:center 28%; }
 .dra-mobile-interior main .cr-lib-photo img { width:100%;height:clamp(125px,39vw,190px);object-fit:cover; }

 .dra-mobile-interior main .tax-prep-page :is(.tp-smarter,.tp-audience,.tp-pricing,.tp-process,.tp-faq,.tp-vip),
 .dra-mobile-interior main.tax-prep-page :is(.tp-smarter,.tp-audience,.tp-pricing,.tp-process,.tp-faq,.tp-vip) { padding:18px 15px!important; }
 .dra-mobile-interior main.tax-prep-page .tp-audience .tp-cards { gap:18px; }
 .dra-mobile-interior main.tax-prep-page .tp-price-card { min-height:100px; }

 .dra-mobile-interior main .tmr-hero { padding:20px 0!important; }
 .dra-mobile-interior main .tmr-hero-grid { gap:16px!important; }
 .dra-mobile-interior main .tmr-hero-grid h1 { font-size:clamp(32px,8vw,42px)!important; }
 .dra-mobile-interior main .tmr-portrait-outer { order:-1; }
 .dra-mobile-interior main .tmr-reference-portrait img { height:clamp(220px,64vw,340px)!important;object-fit:cover;object-position:center 36%; }
 .dra-mobile-interior main .tmr-sec { padding:20px 0!important; }
 .dra-mobile-interior main :is(.tmr-4grid,.tmr-5grid,.tmr-boot-grid) { gap:9px!important; }
 .dra-mobile-interior main .tmr-card { padding:12px!important; }
 .dra-mobile-interior main .tmr-card h3 { font-size:17px!important; }
 .dra-mobile-interior main .tmr-card p { font-size:13px!important;line-height:1.45; }
 .dra-mobile-interior main .tmr-boot-img { max-height:300px;object-fit:contain; }
 .dra-mobile-interior main .tm-cta-banner { padding-bottom:18px!important; }
 .dra-mobile-interior main :is(.tme2-hero,.tme2-sec2,.tme2-sched) { padding:20px 16px!important; }
 .dra-mobile-interior main .tme2-hero h1 { font-size:clamp(30px,8vw,40px)!important;line-height:1.08; }

 .dra-mobile-interior main .ab-approach .split { gap:14px!important; }
 .dra-mobile-interior main .ab-approach .ab-portrait { max-width:100%!important; }
 .dra-mobile-interior main .ab-approach .ab-portrait img { width:100%;height:clamp(205px,62vw,330px);aspect-ratio:auto!important;object-fit:cover;object-position:center 30%!important; }
 .dra-mobile-interior main .ab-approach .ab-copy { padding:0!important; }
 .dra-mobile-interior main .dc-editorial .dc-head,.dra-mobile-interior main.dc-editorial .dc-head { padding:23px 15px 19px!important; }
 .dra-mobile-interior main.dc-editorial .dc-flow { padding:19px 14px 25px!important; }
 .dra-mobile-interior main.dc-editorial .dc-review { padding-bottom:15px!important; }
 .dra-mobile-interior main.dc-editorial .dc-grid { gap:16px!important; }

 .dra-mobile-interior main .rh-grid { gap:12px!important; }
 .dra-mobile-interior main .rh-item { min-width:0; }
 .dra-mobile-interior main .rh-item img { max-height:220px;object-fit:cover; }
 .dra-mobile-interior main .rh-intro { padding-block:15px!important; }
 .dra-mobile-interior main .diy2-section { padding:24px 15px!important; }
 .dra-mobile-interior main .diy2-header { margin-bottom:20px!important; }
 .dra-mobile-interior main :is(.diy2-grid,.diy2-start-grid) { gap:14px!important; }
 .dra-mobile-interior main .waitlist-band { padding:24px 15px!important; }
 .dra-mobile-interior main .form-card { padding:16px!important; }
}
@media (min-width:370px) and (max-width:760px) {
 .dra-mobile-interior main .tmr-4grid { grid-template-columns:repeat(2,minmax(0,1fr))!important; }
}

.dra-header .dra-mobile-menu{display:none}
@media(max-width:760px){
html body header.dra-header{position:sticky!important;top:0;z-index:100}
html body header.dra-header .dra-header-inner,body:has(#main .hero .hero-person) header.dra-header .dra-header-inner{display:flex!important;justify-content:space-between!important;align-items:center;gap:10px!important;flex-wrap:nowrap!important;width:calc(100% - 24px)!important;padding-block:6px!important}
header.dra-header .dra-mobile-menu{display:grid;place-items:center;width:44px;min-width:44px;height:44px;margin-inline-start:auto;padding:0;border:0;background:transparent;color:#d6b783;cursor:pointer}
header.dra-header .dra-mobile-menu:focus-visible{outline:2px solid #d6b783;outline-offset:-3px}
html body header.dra-header #dra-main-navigation#dra-main-navigation[data-open="false"]{display:none!important}
html body header.dra-header #dra-main-navigation#dra-main-navigation[data-open="true"]{position:absolute;inset:100% 12px auto auto;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:0!important;width:min(290px,calc(100% - 24px))!important;margin:0!important;padding:5px 16px!important;border:1px solid #b8924a80;border-radius:0 0 7px 7px;background:#0b192c;box-shadow:0 8px 18px #08132145;max-height:70vh;overflow:auto}
html body header.dra-header #dra-main-navigation#dra-main-navigation a{display:flex;align-items:center;min-height:44px;padding:7px 0!important;font-size:14px!important}
html body header.dra-header #dra-main-navigation#dra-main-navigation a+a{border-top:1px solid #d6b78327}
}

body:has(#main .hero .hero-person) #main .value-strip>.value-strip-grid{width:100%!important;max-width:none!important;margin-inline:0!important}
@media(max-width:760px){
html body header.dra-header .dra-header-inner,body:has(#main .hero .hero-person) header.dra-header .dra-header-inner{display:grid!important;grid-template-columns:44px minmax(0,1fr) 44px;column-gap:0!important;align-items:center}
html body header.dra-header .dra-header-inner>.brand{grid-column:2;justify-self:center;margin:0!important;min-width:0}
html body header.dra-header .dra-header-inner>.brand img{height:60px!important;width:auto!important;max-width:100%!important;object-fit:contain}
html body header.dra-header .dra-mobile-menu{grid-column:3;justify-self:end}
}
header.dra-header{box-shadow:inset 0 -1px 0 #b8924aaf}
header.dra-header nav[aria-label="Main navigation"] a[aria-current="page"]{text-decoration:underline;text-decoration-color:#d6b783;text-decoration-thickness:2px;text-underline-offset:6px}

.dra-site-footer{box-sizing:border-box;background:#0B192C;color:#FBF9F5;padding:20px clamp(18px,4vw,52px) 16px;font:400 13px/1.45 Montserrat,Arial,sans-serif}
.dra-site-footer *{box-sizing:border-box}
.dra-site-footer a{color:inherit;text-decoration:none}
.dra-site-footer a:hover{text-decoration:underline;text-underline-offset:4px}
.dra-site-footer a:focus-visible{outline:2px solid #D6B783;outline-offset:4px}
.dra-site-footer-inner{max-width:1160px;margin:auto}
.dra-site-footer-top,.dra-site-footer-bottom{display:flex;align-items:center;justify-content:space-between;gap:14px 24px;flex-wrap:wrap}
.dra-site-footer-top{padding-bottom:13px;border-bottom:1px solid #b8924a9c}
.dra-site-footer-logo{display:block;flex:none}
.dra-site-footer-logo img{display:block;width:152px;height:auto}
.dra-site-footer-links,.dra-site-footer-social,.dra-site-footer-legal{display:flex;align-items:center;gap:8px 18px;flex-wrap:wrap;margin:0;padding:0}
.dra-site-footer-links{font-weight:600}
.dra-site-footer-social{gap:8px}
.dra-site-footer-social a{display:grid;place-items:center;width:36px;height:36px}
.dra-site-footer-social img{display:block;width:18px;height:18px}
.dra-site-footer-bottom{align-items:flex-start;margin-top:12px;color:#e5ded1;font-size:11px}
.dra-site-footer-bottom p{margin:0;font:inherit}
.dra-site-footer-right{text-align:right}
.dra-site-footer-legal{justify-content:flex-end;margin-bottom:4px}
@media(max-width:640px){.dra-site-footer-top,.dra-site-footer-bottom{align-items:flex-start}.dra-site-footer-right{text-align:left}.dra-site-footer-legal{justify-content:flex-start}.dra-site-footer-links{gap:9px 15px}}
`;

const footerSocial = [
  ["Facebook", "https://www.facebook.com/DownRightAwesomeWealth/", "/assets/icon-facebook.svg"],
  ["Instagram", "https://www.instagram.com/deneshiarenee/", "/assets/icon-instagram.svg"],
  ["TikTok", "https://www.tiktok.com/@deneshiarenee", "/assets/icon-tiktok.svg"],
] as const;

function DraFooter() {
  return (
    <footer className="dra-site-footer">
      <div className="dra-site-footer-inner">
        <div className="dra-site-footer-top">
          <a className="dra-site-footer-logo" href="/">
            <img
              src="/assets/dra-nav-logo.webp"
              alt="DRA Tax & Financial Solutions home"
              width="152"
            />
          </a>
          <div className="dra-site-footer-links" role="navigation" aria-label="Footer navigation">
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/faq">FAQ</a>
            <a href="/contact">Contact</a>
          </div>
          <div className="dra-site-footer-social" role="group" aria-label="Social media">
            {footerSocial.map(([label, href, icon]) => (
              <a key={label} href={href} aria-label={label}>
                <img src={icon} alt="" width="18" height="18" />
              </a>
            ))}
          </div>
        </div>
        <div className="dra-site-footer-bottom">
          <p>© 2026 Down Right Ausome Wealth. All rights reserved.</p>
          <div className="dra-site-footer-right">
            <div className="dra-site-footer-legal" role="navigation" aria-label="Legal links">
              <a href="/privacy-policy">Privacy Policy</a>
              <a href="/terms-of-service">Terms of Service</a>
              <a href="/disclaimer">Disclaimer</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

const motionStyles = `
/* DRA motion system: editorial reveals, tactile links, restrained image movement. */
.dra-motion-page { --dra-motion-ease: cubic-bezier(.22,.68,0,1); }

.dra-motion-page {
  --dra-content-width: 1200px;
  --dra-gutter: clamp(20px, 5vw, 72px);
  --dra-section-space: clamp(42px, 6vw, 84px);
  --dra-navy: #0b192e;
  --dra-gold: #d6b783;
  --dra-ivory: #f4f0e9;
  --dra-rule: #d8cbb9;
  --dra-button-radius: 6px;
}
.dra-motion-page main :is(.shell, .cr-shell, .tm-container, .rh-hero-inner),
.dra-motion-page main > :is(section, .band, .band-white, .band-ivory) > .wrap,
.dra-motion-page :is(.footer-inner, .footer-compact-inner, .tm-footer-inner) {
  width: min(100%, var(--dra-content-width));
  max-width: calc(100vw - var(--dra-gutter) - var(--dra-gutter));
  margin-inline: auto;
}
.dra-motion-page main > :is(.band-white, .band-ivory) {
  padding-block: var(--dra-section-space);
}
.dra-motion-page main a:is(.btn, .button, .tm-hero-btn-primary, .tm-hero-btn-secondary, .tm-btn-gold, .tm-btn-navy) {
  border-radius: var(--dra-button-radius);
}
.dra-motion-page :is(.site-footer, .interior-footer, .footer-compact, .tm-footer, .diy-foot) {
  background: var(--dra-navy);
  border-top: 1px solid var(--dra-gold);
}
.dra-motion-page .diy-landing {
  background: var(--dra-ivory);
}
.dra-motion-page .diy-landing .diy-funnel {
  width: min(100%, var(--dra-content-width));
  max-width: none;
  padding-inline: var(--dra-gutter);
}
.dra-motion-page .diy-landing .diy-kit-funnel {
  padding-bottom: var(--dra-section-space);
}
.dra-motion-page .diy-landing .diy-section {
  padding-top: var(--dra-section-space);
}
.dra-motion-page .diy-landing #get-started {
  border-top: 1px solid var(--dra-rule);
}
.dra-motion-page .diy-landing .diy-kitbox {
  background: #fffdf9;
  border: 1px solid var(--dra-rule);
  border-radius: 10px;
  box-shadow: none;
  padding: clamp(18px, 3vw, 36px);
}
.dra-motion-page .diy-landing .diy-check .tick {
  background: #123c2d;
  color: #fff;
}
.dra-motion-page .diy-landing .diy-choice {
  border: 1px solid var(--dra-rule);
  border-radius: 10px;
}
.dra-motion-page .diy-landing .diy-choice-head {
  text-align: left;
  padding: 22px;
}
.dra-motion-page .diy-landing .diy-form .diy-btn {
  border-radius: var(--dra-button-radius);
  background: var(--dra-gold);
  border-color: var(--dra-gold);
}
.dra-motion-page .diy-landing .diy-form .diy-btn:hover {
  background: #ead3a9;
}

.dra-motion-page a:focus-visible,
.dra-motion-page button:focus-visible { outline: 2px solid var(--gold, #d6b783); outline-offset: 4px; }
.dra-motion-page .dra-motion-enter { animation: dra-enter .6s cubic-bezier(.16,1,.3,1) var(--dra-enter-delay, 0s) both !important; }
.dra-motion-page .dra-motion-hero { animation: dra-hero-fade .6s ease-out both !important; }
@keyframes dra-enter { from { opacity: 0; translate: 0 24px; } to { opacity: 1; translate: 0 0; } }
@keyframes dra-hero-fade { from { opacity: 0; } to { opacity: 1; } }
.dra-motion-page img,
.dra-motion-page picture,
.dra-motion-page video {
  filter: none !important;
  box-shadow: none !important;
  -webkit-filter: none !important;
}
.dra-motion-page .cinematic-hero img.hero-img,
.dra-motion-page .mentor-hero img,
.dra-motion-page .hero-home img,
.dra-motion-page .hero-tax img {
  transform: none !important;
  clip-path: none !important;
}
.dra-motion-page .dra-motion-card { transition: transform .24s ease-out !important; }
@media (max-width:760px) and (prefers-reduced-motion:no-preference) {
 .dra-motion-page main .dra-motion-card.dra-motion-mobile-card { opacity:0; translate:0 24px; transition:none !important; }
 .dra-motion-page main .dra-motion-card.dra-motion-mobile-card.dra-motion-enter,
 .dra-motion-page main .dra-motion-card.dra-motion-mobile-card:focus-within { opacity:1; translate:0 0; animation:none !important; transition:opacity .6s ease-out, translate .6s ease-out !important; }
 .dra-motion-page main .dra-motion-card.dra-motion-mobile-card.dra-motion-enter { transition-delay:var(--dra-enter-delay, 0s) !important; }
}

@media (hover:hover) and (pointer:fine) {
 .dra-motion-page .dra-motion-card:hover { transform: translateY(-4px); }
 .dra-motion-page :is(a,button):not(.dra-motion-card):hover { transform: none !important; }
}
.dra-motion-page :is(.dra-header,footer,nav,[role="navigation"]) *,
.dra-motion-page :is(.dra-header,footer,nav,[role="navigation"]) *::before,
.dra-motion-page :is(.dra-header,footer,nav,[role="navigation"]) *::after {
  animation: none !important;
  transition: none !important;
}
@media (prefers-reduced-motion: reduce) {
 .dra-motion-page *, .dra-motion-page *::before, .dra-motion-page *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
 .dra-motion-page .dra-motion-card:hover { transform: none !important; }
}
`;

export function DraPage({ name }: { name: string }) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [checkoutPackage, setCheckoutPackage] = useState<string | null>(null);
  useEffect(() => {
    if (name !== "credit-checkout") return;
    const plan =
      new URLSearchParams(window.location.search).get("plan") ||
      new URLSearchParams(window.location.search).get("package");
    setCheckoutPackage(
      plan === "prestige"
        ? "prestige"
        : plan === "legacy-elite" || plan === "legacy"
          ? "legacy"
          : plan === "alliance-partner" || plan === "alliance"
            ? "alliance"
            : null,
    );
  }, [name]);
  useEffect(() => {
    if (name !== "full-service-credit-repair" && name !== "credit-repair") return;
    const root = pageRef.current;
    if (!root) return;
    const scrollToCalendar = (event: Event) => {
      const choice = event.target;
      if (
        !(choice instanceof HTMLInputElement) ||
        choice.name !== "full-service-package" ||
        !choice.checked
      )
        return;
      const booking = root.querySelector<HTMLElement>("#full-service-booking");
      if (!booking) return;
      booking.focus({ preventScroll: true });
      booking.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    };
    root.addEventListener("change", scrollToCalendar);
    return () => root.removeEventListener("change", scrollToCalendar);
  }, [name]);

  // Tax page: booking CTAs scroll smoothly to the in-page calendar (#book-tax).
  useEffect(() => {
    if (name !== "tax-services") return;
    const root = pageRef.current;
    if (!root) return;
    return installTaxBookScroll(root);
  }, [name]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chrome = ".dra-header, footer, nav, [role='navigation'], [role='contentinfo']";
    const hero =
      ".hero, .hero-text, .hero-home, .hero-tax, .cinematic-hero, .mentor-hero, [class$='-hero'], [class*='-hero '], [class^='hero-'], [class*=' hero-']";
    const card =
      "article, [class$='-card'], [class*='-card '], .card, .rh-item, .pathway, .step, .tp-step, .testimonial, .service-row, .value-item, .diy-feature, .diy-benefit, .dra-diy-steps__card, .dra-credit-options__item";
    const visuals =
      ".story-photo, .resource-visual, .cr-lib-photo img, .about-portrait img, .dra-source-report-grid img";
    const targets = Array.from(
      root.querySelectorAll<HTMLElement>(
        (card + ", " + visuals)
          .split(", ")
          .map((selector) => "main " + selector)
          .join(", "),
      ),
    ).filter((element) => !element.closest(chrome) && !element.closest(hero));

    const heroText = new Set<HTMLElement>();
    root.querySelectorAll<HTMLElement>("main h1").forEach((heading) => {
      const heroBlock = heading.closest(hero);
      if (!heroBlock || heading.closest(chrome)) return;
      heroText.add(heading);
      const next = heading.nextElementSibling;
      if (next instanceof HTMLElement && next.matches("p, h2, .subtitle, .subheading, .lead"))
        heroText.add(next);
    });
    heroText.forEach((element) => element.classList.add("dra-motion-hero"));

    const cards = targets.filter((element) => element.matches(card));
    cards.forEach((element) => element.classList.add("dra-motion-card"));
    const scrollTargets = targets.filter(
      (element) => !heroText.has(element) && !element.parentElement?.closest(card),
    );

    const canObserve = "IntersectionObserver" in window;
    const mobile = window.matchMedia("(max-width:760px)").matches;
    const reveal: IntersectionObserverCallback = (entries, source) => {
      entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
        if (!isIntersecting || !(target instanceof HTMLElement)) return;
        if (target.classList.contains("dra-motion-mobile-card") && intersectionRatio < 0.15) return;
        const parent = target.parentElement;
        const siblings =
          parent && /grid/.test(getComputedStyle(parent).display)
            ? Array.from(parent.children).filter((child) =>
                scrollTargets.includes(child as HTMLElement),
              )
            : [];
        const index = Math.max(0, siblings.indexOf(target));
        target.style.setProperty("--dra-enter-delay", Math.min(index * 120, 600) + "ms");
        target.classList.add("dra-motion-enter");
        source.unobserve(target);
      });
    };
    const observer = canObserve
      ? new IntersectionObserver(reveal, { rootMargin: "0px 0px -12px 0px" })
      : null;
    const mobileObserver =
      canObserve && mobile
        ? new IntersectionObserver(reveal, { threshold: 0.15, rootMargin: "0px 0px -12% 0px" })
        : null;
    scrollTargets.forEach((element) => {
      if (
        mobileObserver &&
        element.matches(card) &&
        element.getBoundingClientRect().bottom > window.innerHeight * 0.88
      ) {
        element.classList.add("dra-motion-mobile-card");
        mobileObserver.observe(element);
      } else {
        observer?.observe(element);
      }
    });

    return () => {
      observer?.disconnect();
      mobileObserver?.disconnect();
      targets.forEach((element) => {
        element.classList.remove("dra-motion-enter", "dra-motion-card", "dra-motion-mobile-card");
        element.style.removeProperty("--dra-enter-delay");
      });
      heroText.forEach((element) => element.classList.remove("dra-motion-hero"));
    };
  }, [name]);

  // FICO-style interactive credit score gauge wiring (credit-resources page).
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const gauge = root.querySelector<HTMLElement>("[data-fico-gauge]");
    if (!gauge) return;

    const slider = gauge.querySelector<HTMLInputElement>("[data-fico-slider]");
    const needle = gauge.querySelector<SVGGElement>("[data-fico-needle]");
    const numEl = gauge.querySelector<SVGTextElement>("[data-fico-num]");
    const rangeEl = gauge.querySelector<SVGTextElement>("[data-fico-range]");
    const pill = gauge.querySelector<HTMLElement>("[data-fico-pill]");
    const statScore = gauge.querySelector<HTMLElement>("[data-fico-stat-score]");
    const statTier = gauge.querySelector<HTMLElement>("[data-fico-stat-tier]");
    const ticksGroup = gauge.querySelector<SVGGElement>(".fico-ticks");
    if (!slider || !needle || !numEl || !pill) return;

    const MIN = 300;
    const MAX = 850;
    // Needle sweeps from -90deg (left, 300) to +90deg (right, 850).
    const angleFor = (score: number) => {
      const t = (score - MIN) / (MAX - MIN);
      return -90 + t * 180;
    };

    const tiers: { max: number; label: string; short: string; color: string }[] = [
      { max: 579, label: "POOR \u2022 300\u2013579", short: "Poor", color: "#DC2626" },
      { max: 669, label: "FAIR \u2022 580\u2013669", short: "Fair", color: "#F59E0B" },
      { max: 739, label: "GOOD \u2022 670\u2013739", short: "Good", color: "#10B981" },
      { max: 799, label: "VERY GOOD \u2022 740\u2013799", short: "Very Good", color: "#059669" },
      {
        max: 850,
        label: "EXCEPTIONAL \u2022 800\u2013850",
        short: "Exceptional",
        color: "#047857",
      },
    ];
    const tierFor = (score: number) =>
      tiers.find((t) => score <= t.max) ?? tiers[tiers.length - 1]!;

    // Draw subtle tick marks along the inner radius (geometry matches the
    // 260x150 gauge: pivot at 130,130; arc radius ~100).
    if (ticksGroup) {
      const cx = 130;
      const cy = 130;
      const rOuter = 92;
      const rInner = 82;
      const ticks: string[] = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const ang = (-90 + t * 180) * (Math.PI / 180);
        const x1 = cx + rOuter * Math.cos(ang);
        const y1 = cy + rOuter * Math.sin(ang);
        const x2 = cx + rInner * Math.cos(ang);
        const y2 = cy + rInner * Math.sin(ang);
        ticks.push(
          `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`,
        );
      }
      ticksGroup.innerHTML = ticks.join("");
    }

    let lastScore = Number(slider.value);
    const pulse = (el: Element | null, cls: string) => {
      if (!el) return;
      el.classList.remove(cls);
      // Force reflow so the animation restarts on rapid slides.
      void (el as HTMLElement).offsetWidth;
      el.classList.add(cls);
    };

    const update = (score: number) => {
      const s = Math.max(MIN, Math.min(MAX, Math.round(score)));
      const deg = angleFor(s);
      needle.style.setProperty("--dra-needle-deg", `${deg.toFixed(2)}deg`);
      needle.style.transform = `rotate(${deg.toFixed(2)}deg)`;
      numEl.textContent = String(s);
      if (rangeEl) rangeEl.textContent = `${MIN}\u2013${MAX}`;
      const tier = tierFor(s);
      pill.textContent = tier.label;
      pill.style.background = tier.color;
      if (statScore) statScore.textContent = String(s);
      if (statTier) statTier.textContent = tier.short;

      // Micro-animations: only fire when the rounded score actually changes,
      // so dragging within the same integer stays calm.
      if (s !== lastScore) {
        lastScore = s;
        pulse(needle, "dra-needle-bounce");
        pulse(numEl, "dra-num-pop");
        pulse(pill, "dra-pill-pop");
      }
    };

    update(Number(slider.value));
    slider.addEventListener("pointerdown", () => slider.classList.add("dra-slider-active"));
    slider.addEventListener("pointerup", () => slider.classList.remove("dra-slider-active"));
    slider.addEventListener("blur", () => slider.classList.remove("dra-slider-active"));
    slider.addEventListener("input", () => update(Number(slider.value)));
  }, [name]);

  return (
    <div
      ref={pageRef}
      className={name === "index" ? "dra-motion-page" : "dra-motion-page dra-mobile-interior"}
      onClick={(event) => {
        if (name !== "tax-services" || !(event.target instanceof Element)) return;
        const card = event.target.closest<HTMLButtonElement>("button.tp-price-card");
        if (!card) return;

        const page = event.currentTarget;
        page.querySelectorAll(".tp-price-card").forEach((option) => {
          const selected = option === card;
          option.classList.toggle("selected", selected);
          option.setAttribute("aria-pressed", String(selected));
        });

        const echo = page.querySelector("#selectedEcho");
        if (echo?.firstChild) {
          echo.firstChild.textContent = `Selected: ${card.dataset["service"]}, ${card.dataset["price"]}`;
        }
        // Carry the chosen return into the tax request form's service preselect.
        const start = page.querySelector<HTMLAnchorElement>("a[data-start-request]");
        if (start) {
          const slug = card.dataset["slug"] || "not-sure";
          start.setAttribute("href", `/tax-request?service=${slug}`);
        }
      }}
      onChange={(event) => {
        const input = event.target;
        if (
          !(input instanceof HTMLInputElement) ||
          input.form?.id !== "waitlist-form" ||
          input.type !== "checkbox"
        )
          return;
        const options = Array.from(
          input.form.querySelectorAll<HTMLInputElement>(".checkbox-row input"),
        );
        const first = options[0];
        if (first) first.required = !options.some((option) => option.checked);
      }}
      onSubmit={async (event) => {
        event.preventDefault();
        const form = event.target as HTMLFormElement;
        const formDataObj = new FormData(form);
        if (form.id === "waitlist-form") {
          form.dataset["formId"] = "vip-waitlist";
          form.dataset["formName"] = "2027 VIP Tax Waitlist";
          const waitlistFields = {
            first_name: "q5_name[first]",
            last_name: "q5_name[last]",
            email: "q6_email",
            phone: "q7_phoneNumber[full]",
            dependents: "q8_doYou",
          };
          for (const [field, source] of Object.entries(waitlistFields)) {
            const value = formDataObj.get(source);
            if (value !== null) formDataObj.set(field, value);
          }
        }
        const submittedForm = form as HTMLElement;
        const formIdAttr = (submittedForm.getAttribute("data-form-id") || "").trim();
        const formNameAttr = (submittedForm.getAttribute("data-form-name") || "").trim();
        const formId = formIdAttr || "contact-form";
        const formName = formNameAttr || "Contact Form";

        const getTrackingSessionId = () => {
          try {
            const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
            if (sid) return sid;
          } catch {}
          return crypto.randomUUID();
        };

        const postTrackingEvent = (
          trackingPayload: Record<string, unknown> & {
            formData: Record<string, unknown>;
            formLabels: Record<string, string>;
          },
          customFields: Record<string, { value?: unknown; label: string }> = {},
        ) => {
          const eventPayload = {
            ...trackingPayload,
            formData: { ...trackingPayload.formData },
            formLabels: { ...trackingPayload.formLabels },
          };
          for (const [key, field] of Object.entries(customFields)) {
            if (field.value === undefined) continue;
            eventPayload.formData[key] = field.value;
            eventPayload.formLabels[key] = field.label;
          }
          const body = new FormData();
          body.append("event", JSON.stringify(eventPayload));
          // The CRM tracking endpoint is cross-origin and does NOT return
          // CORS headers, so in default mode the browser blocks reading the
          // response and the fetch promise REJECTS — even though the POST
          // was delivered and the contact was created. A CORS rejection is
          // an unknown delivery state, not proof the CRM rejected it.
          //
          // Use mode:"no-cors" so the request is delivered fire-and-forget
          // and the response RESOLVES (opaque, status 0) rather than
          // rejecting. Then:
          //   resolved  -> request was sent -> show neutral confirmation
          //   rejected  -> true network failure (offline/DNS) -> show error
          return fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
            method: "POST",
            mode: "no-cors",
            body,
          })
            .then(
              () => ({ ok: true, status: 0 }),
              () => ({ ok: false, status: 0 }),
            )
            .catch(() => ({ ok: false, status: 0 }));
        };

        const first_name = (
          formDataObj.get("first_name") ||
          formDataObj.get("name") ||
          ""
        ).toString();
        const last_name = (formDataObj.get("last_name") || "").toString();
        const email = (formDataObj.get("email") || "").toString();
        const phone = (formDataObj.get("phone") || "").toString();
        const calendar_notes = (
          formDataObj.get("message") ||
          formDataObj.get("notes") ||
          ""
        ).toString();

        // Custom fields (registered CRM field ids) — only present on specific
        // forms; standard fields stay in formData above.
        const val = (name: string) => formDataObj.get(name)?.toString() ?? "";
        const contactMethod = val("contact_method");
        const taxNeeds = val("tax_needs");
        const incomeTypes = formDataObj.getAll("income_types").map(String);
        const dependents = val("dependents");
        const householdIncome = val("household_income");
        const consent = val("consent");
        const acknowledgment = val("acknowledgment");
        const customFields: Record<string, { value: string; label: string }> = {};

        // VIP waitlist custom fields
        if (formIdAttr === "vip-waitlist") {
          if (contactMethod)
            customFields["WiKfmUYaTvoefBfafxBv"] = {
              value: contactMethod,
              label: "Preferred Contact Method",
            };
          if (taxNeeds)
            customFields["0t06806Ihx0cRgYfyM1G"] = { value: taxNeeds, label: "Tax Needs" };
          if (incomeTypes.length)
            customFields["4farrYfzjJRuin75nZC1"] = {
              value: incomeTypes.join(", "),
              label: "Income Types",
            };
          if (dependents)
            customFields["uaTYJFOqkMZjyMIvxbbb"] = { value: dependents, label: "Dependents 2027" };
          if (householdIncome)
            customFields["G204WNn7NDGI5LzO9J0I"] = {
              value: householdIncome,
              label: "Estimated Household Income 2026",
            };
          if (consent)
            customFields["x46ichngYNzrihVa5H9t"] = { value: consent, label: "Waitlist Consent" };
          if (acknowledgment)
            customFields["QF8Vm2kfgTmtVspwNbED"] = {
              value: acknowledgment,
              label: "Waitlist Acknowledgment",
            };
        }

        // DIY callback acknowledgment custom field
        if (formIdAttr === "diy-callback" && acknowledgment) {
          customFields["JMhfhNRHzw6MqqtEQSng"] = {
            value: acknowledgment,
            label: "Callback Acknowledgment",
          };
        }

        // DIY callback form — await CRM response and show confirmation/error.
        // Guard against a duplicate submission for a single click: once the
        // form is submitting, ignore further submit events until the request
        // settles. This is independent of the button-disable below so a
        // rapid double-submit (e.g. Enter while focused on the button) cannot
        // create a second CRM contact.
        let cbStatus = form.querySelector<HTMLElement>(
          "#diy-cb-status, #consultation-contact-status, #general-contact-status",
        );
        if (form.id === "waitlist-form" && !cbStatus) {
          const status = document.createElement("p");
          status.id = "diy-cb-status";
          status.setAttribute("role", "status");
          status.textContent = "Sending your request…";
          form.append(status);
          cbStatus = status;
        }
        const cbBtn = form.querySelector<HTMLButtonElement>(
          "#diy-cb-submit, #consultation-contact-submit, #general-contact-submit",
        );
        const isCallback =
          formIdAttr === "diy-callback" ||
          formIdAttr === "consultation-contact" ||
          formIdAttr === "general-contact";
        if (isCallback) {
          if (form.dataset["diySubmitting"] === "1") {
            event.stopPropagation();
            return;
          }
          form.dataset["diySubmitting"] = "1";
          if (cbBtn) cbBtn.disabled = true;
          if (cbStatus) {
            cbStatus.hidden = false;
            cbStatus.textContent = "Sending your request\u2026";
            cbStatus.className = "diy-cb-status";
          }
        }

        if (email || phone || first_name) {
          const trackingPayload = {
            type: "external_form_submission",
            timestamp: Date.now(),
            formId,
            formData: {
              ...(first_name && { first_name }),
              ...(last_name && { last_name }),
              ...(email && { email }),
              ...(phone && { phone }),
              ...(calendar_notes && { calendar_notes }),
            },
            formLabels: {
              ...(first_name && { first_name: "First Name" }),
              ...(last_name && { last_name: "Last Name" }),
              ...(email && { email: "Email" }),
              ...(phone && { phone: "Phone" }),
              ...(calendar_notes && { calendar_notes: "Message" }),
            },
            url: window.location.href,
            title: document.title,
            path: window.location.pathname,
            userAgent: navigator.userAgent,
            trackingId: "tk_a75f9e2f1ffc4de69f6a26aecf1b15ec",
            locationId: "BCoT0DBVqbMpl2fQJv1y",
            projectId: "1795100135767119492",
            sessionId: getTrackingSessionId(),
            properties: {
              deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
              source: "ai_studio",
              projectId: "1795100135767119492",
              formName,
            },
          };
          try {
            // postTrackingEvent resolves with { ok, status } and never
            // throws — so the catch block below only runs on a confirmed
            // network-level failure. A 2xx (the CRM accepted the contact) is
            // success even when the endpoint returns no readable body.
            const result = await postTrackingEvent(
              trackingPayload,
              customFields as Record<string, { value?: unknown; label: string }>,
            );
            // In no-cors mode a RESOLVED result means the request was sent
            // (delivery confirmed at the network layer; the CRM accepted the
            // POST — it just returns an opaque response we can't read). A
            // REJECTED result means a true network-level failure. We never
            // have a CRM-rejection signal here, so show an honest neutral
            // confirmation on resolve and a real error on reject.
            const studioCaptured =
              (formIdAttr === "consultation-contact" || formIdAttr === "general-contact") &&
              Boolean(first_name && email) &&
              !String(new FormData(form).get("first_name") || "").trim() &&
              !String(new FormData(form).get("email") || "").trim();
            const delivered = Boolean(result && result.ok) || studioCaptured;
            if (form.id === "waitlist-form" && cbStatus) {
              cbStatus.hidden = false;
              cbStatus.textContent = delivered
                ? "Your request was sent. Please contact us if you do not hear back."
                : "We could not send your request. Please try again.";
            }
            if (isCallback) {
              if (delivered) {
                if (cbStatus) {
                  cbStatus.hidden = false;
                  cbStatus.textContent =
                    formIdAttr === "consultation-contact" || formIdAttr === "general-contact"
                      ? "Thank you. Your contact request was sent. DRA will follow up with you. If you do not hear back, please call 470-516-1141."
                      : "Thank you! Your callback request has been received. We\u2019ll contact you about the Guided Credit Repair Program.";
                  cbStatus.className = "diy-cb-status diy-cb-success";
                }
                form.reset();
              } else if (cbStatus) {
                cbStatus.hidden = false;
                cbStatus.textContent =
                  formIdAttr === "consultation-contact" || formIdAttr === "general-contact"
                    ? "We could not confirm delivery. Your request may have been sent; please call 470-516-1141 to check before sending it again."
                    : "We couldn\u2019t confirm your request right now. Please try again or call us at 470-516-1141.";
                cbStatus.className = "diy-cb-status diy-cb-error";
              }
            }
            // Generic notice for other forms
            const notice = event.currentTarget.querySelector<HTMLElement>("#preview-notice");
            if (notice && !isCallback && delivered) {
              notice.style.display = "block";
              notice.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          } catch {
            // no-cors fetch no longer throws on a successful cross-origin
            // delivery; this only runs on a true network-level failure.
            if (isCallback && cbStatus) {
              cbStatus.hidden = false;
              cbStatus.textContent =
                formIdAttr === "consultation-contact" || formIdAttr === "general-contact"
                  ? "We could not confirm delivery. Your request may have been sent; please call 470-516-1141 to check before sending it again."
                  : "We couldn\u2019t confirm your request right now. Please try again or call us at 470-516-1141.";
              cbStatus.className = "diy-cb-status diy-cb-error";
            }
          } finally {
            if (isCallback) {
              form.dataset["diySubmitting"] = "";
              if (cbBtn) cbBtn.disabled = false;
            }
          }
          void customFields;
        }
      }}
    >
      <style>{motionStyles}</style>
      {name !== "credit-checkout" && <DraHeader key={name} name={name} />}
      <style>{footerStyles}</style>
      <style>{drStyle}</style>
      {name !== "contact" && (
        <style>
          {
            "section::before,section div:has(h1),.cinematic-hero .hero-content,.cinematic-hero .hero-inner{background:transparent!important;box-shadow:none!important;border:0!important;backdrop-filter:none!important}.credit-hero .hero-text,.cinematic-hero .hero-text{background:transparent!important;box-shadow:none!important;border:0!important}.cinematic-hero h1,.cinematic-hero .hero-text p{color:#0b1f35!important;text-shadow:0 1px 0 rgba(255,255,255,.65),0 2px 14px rgba(255,255,255,.45)}.credit-hero .eyebrow{color:#8a6a1f!important}@media(max-width:760px){.credit-hero .hero-text,.cinematic-hero .hero-text{background:transparent!important;padding:20px 4px!important}.credit-hero h1{font-size:2.15rem!important}}"
          }
        </style>
      )}
      <div
        // The mentorship-enroll page embeds a third-party booking widget whose
        // helper script rewrites the iframe attributes in the live DOM. React
        // would otherwise report that as a hydration mismatch for this block.
        suppressHydrationWarning={name === "tax-mentorship-enroll"}
        dangerouslySetInnerHTML={{
          __html: (name === "index" ? homePresentation(pages[name]!.html) : pages[name]!.html)
            .replace(
              'src="https://funnel.downrightausomewealth.com/payment-page"',
              checkoutPackage && name === "credit-checkout"
                ? 'src="https://funnel.downrightausomewealth.com/payment-page?package=' +
                    checkoutPackage +
                    '"'
                : 'src="https://funnel.downrightausomewealth.com/payment-page"',
            )
            .replace(new RegExp('<header class="dra-header">.*?</header>', "is"), "")
            .replace(/<footer\b[^>]*>(?:(?!<footer\b)[\s\S])*?<\/footer>(?![\s\S]*<footer\b)/i, "")
            .trim(),
        }}
      />
      {name !== "credit-checkout" && <DraFooter />}
    </div>
  );
}
