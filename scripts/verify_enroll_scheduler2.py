import asyncio, json
from pathlib import Path
from playwright.async_api import async_playwright

SHOTS = Path("/tmp/browser/enroll")
SHOTS.mkdir(parents=True, exist_ok=True)
BASE = "http://localhost:8080"

JS = """() => {
  const fr = document.querySelector('#Eo6P4A5bLSnnPldXZ38e');
  const panel = document.querySelector('.tme2-cal-panel');
  const r = fr ? fr.getBoundingClientRect() : null;
  const pr = panel ? panel.getBoundingClientRect() : null;
  const h1s = [...document.querySelectorAll('h1')].map(h => h.innerText.trim());
  return {
    title: document.title,
    titleLen: document.title.length,
    desc: (document.querySelector('meta[name=description]')||{}).content,
    descLen: ((document.querySelector('meta[name=description]')||{}).content||'').length,
    canonical: (document.querySelector('link[rel=canonical]')||{}).href,
    ogTitle: (document.querySelector('meta[property="og:title"]')||{}).content,
    h1s,
    h1count: h1s.length,
    h2s: [...document.querySelectorAll('h2')].map(h => h.innerText.trim()),
    iframe: r ? {w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), src: fr.getAttribute('src')} : null,
    iframeMinH: fr ? getComputedStyle(fr).minHeight : null,
    panel: pr ? {w: Math.round(pr.width), h: Math.round(pr.height)} : null,
    hasOpenLink: /Open the booking calendar|Open Booking Page/i.test(document.body.innerText),
    trust: [...document.querySelectorAll('.tme2-trust-item')].map(e => e.innerText.replace(/\\s+/g,' ').trim()),
    steps: [...document.querySelectorAll('.tme2-step h3')].map(e => e.innerText.trim()),
    heroCta: (() => { const a = document.querySelector('.tme2-pill'); return a ? {text:a.innerText.trim(), href:a.getAttribute('href')} : null; })(),
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    clipped: [...document.querySelectorAll('#schedule *')].filter(e => e.scrollWidth - e.clientWidth > 2).map(e => e.className).slice(0,5),
    imgsNoAlt: [...document.querySelectorAll('img')].filter(i => !i.getAttribute('alt')).length,
  };
}"""

async def run(w, h, tag):
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        ctx = await b.new_context(viewport={"width": w, "height": h})
        pg = await ctx.new_page()
        errs = []
        pg.on("console", lambda m: errs.append(m.text[:200]) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append("pageerror: " + str(e)[:200]))
        resp = await pg.goto(BASE + "/tax-mentorship-enroll", wait_until="domcontentloaded")
        print(tag, "status", resp.status)
        await pg.wait_for_load_state("networkidle")
        await pg.wait_for_timeout(4000)
        d = await pg.evaluate(JS)
        print(tag, json.dumps(d, indent=1))
        await pg.locator("#schedule").scroll_into_view_if_needed()
        await pg.wait_for_timeout(2500)
        await pg.locator("#schedule").screenshot(path=str(SHOTS / f"sched-{tag}.png"))
        print(tag, "shot", SHOTS / f"sched-{tag}.png")
        # hero CTA -> anchor
        await pg.evaluate("() => window.scrollTo(0,0)")
        await pg.wait_for_timeout(600)
        await pg.locator(".tme2-pill").first.click()
        await pg.wait_for_timeout(2500)
        pos = await pg.evaluate("() => ({y: Math.round(window.scrollY), secTop: Math.round(document.querySelector('#schedule').getBoundingClientRect().top), hash: location.hash})")
        print(tag, "after hero cta", pos)
        print(tag, "errors:", len(errs), errs[:4])
        await ctx.close()
        await b.close()

async def main():
    await run(1526, 1000, "d1526")
    await run(390, 844, "m390")

asyncio.run(main())
