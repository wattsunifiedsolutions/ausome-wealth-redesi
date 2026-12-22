import asyncio, json
from pathlib import Path
from playwright.async_api import async_playwright

SHOTS = Path("/tmp/browser/enroll")
SHOTS.mkdir(parents=True, exist_ok=True)
BASE = "http://localhost:8080"

JS = """() => {
  const sec = document.querySelector('#schedule');
  const fr = document.querySelector('#Eo6P4A5bLSnnPldXZ38e');
  const card = document.querySelector('.tme2-cal-card');
  const h1 = document.querySelector('h1');
  const h2s = [...document.querySelectorAll('h2')].map(h => h.innerText.trim());
  const r = fr ? fr.getBoundingClientRect() : null;
  const cr = card ? card.getBoundingClientRect() : null;
  return {
    title: document.title,
    desc: (document.querySelector('meta[name=description]')||{}).content,
    h1: h1 ? h1.innerText.trim() : null,
    h1count: document.querySelectorAll('h1').length,
    h2s,
    iframe: r ? {w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), src: fr.getAttribute('src')} : null,
    iframeMinH: fr ? getComputedStyle(fr).minHeight : null,
    card: cr ? {w: Math.round(cr.width), h: Math.round(cr.height)} : null,
    hasOpenLink: /Open the booking calendar/i.test(document.body.innerText),
    hasBookTax: /Book a Tax Consultation/i.test(document.body.innerText),
    hasLeaveContact: /Leave Contact/i.test(document.body.innerText),
    trust: [...document.querySelectorAll('.tme2-trust-item')].map(e => e.innerText.trim()),
    steps: [...document.querySelectorAll('.tme2-step h3')].map(e => e.innerText.trim()),
    heroCta: (() => { const a = document.querySelector('.tme2-pill'); return a ? {text:a.innerText.trim(), href:a.getAttribute('href')} : null; })(),
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    secH: sec ? Math.round(sec.getBoundingClientRect().height) : null,
  };
}"""

async def run(w, h, tag):
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        ctx = await b.new_context(viewport={"width": w, "height": h})
        pg = await ctx.new_page()
        errs = []
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append(str(e)))
        resp = await pg.goto(BASE + "/tax-mentorship-enroll", wait_until="domcontentloaded")
        print(tag, "status", resp.status)
        await pg.wait_for_load_state("networkidle")
        await pg.wait_for_timeout(1500)
        d = await pg.evaluate(JS)
        print(tag, json.dumps(d, indent=1))
        # hero CTA click -> smooth scroll to scheduler
        await pg.locator(".tme2-pill").first.click()
        await pg.wait_for_timeout(1800)
        pos = await pg.evaluate("() => ({y: Math.round(window.scrollY), secTop: Math.round(document.querySelector('#schedule').getBoundingClientRect().top), hash: location.hash})")
        print(tag, "after hero cta", pos)
        await pg.wait_for_timeout(2500)
        await pg.screenshot(path=str(SHOTS / f"sched-{tag}.png"))
        # full section shot
        await pg.locator("#schedule").screenshot(path=str(SHOTS / f"section-{tag}.png"))
        print(tag, "errors:", errs[:6])
        await ctx.close()
        await b.close()

async def main():
    await run(1526, 1000, "d1526")
    await run(390, 844, "m390")

asyncio.run(main())
