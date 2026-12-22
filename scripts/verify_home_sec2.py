import asyncio, json
from pathlib import Path
from playwright.async_api import async_playwright

SHOTS = Path("/tmp/browser/sec2")
BASE = "http://localhost:8080"

JS = """() => {
  const pick = sel => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {bg: cs.backgroundColor, img: (cs.backgroundImage||'').slice(0,60),
            top: Math.round(r.top + window.scrollY), h: Math.round(r.height)};
  };
  const cards = [...document.querySelectorAll('#main .services .service-card')].map(c => {
    const r = c.getBoundingClientRect();
    return {t:(c.querySelector('h3')||{}).textContent, w:Math.round(r.width), h:Math.round(r.height),
            clip: c.scrollHeight - c.clientHeight};
  });
  const btn = document.querySelector('#main .dfb-btn');
  const br = btn.getBoundingClientRect();
  return {cards,
    btn: {text: btn.textContent.trim(), href: btn.getAttribute('href'),
          w: Math.round(br.width), h: Math.round(br.height)},
    services: pick('#main #services'),
    story: pick('#main #our-story'),
    tools: pick('#main .dra-tools-band'),
    overflow: document.documentElement.scrollWidth - window.innerWidth};
}"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        for tag, w, h in (("d1526", 1526, 1000), ("m390", 390, 844)):
            ctx = await b.new_context(viewport={"width": w, "height": h})
            pg = await ctx.new_page()
            errs = []
            pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(BASE + "/", wait_until="domcontentloaded")
            await pg.wait_for_load_state("networkidle")
            await pg.wait_for_timeout(900)
            d = await pg.evaluate(JS)
            print(tag, json.dumps(d))
            print(tag, "errors:", errs[:4])
            for sel, name in (("#main #services", "sec2"), ("#main #our-story", "story")):
                loc = pg.locator(sel)
                await loc.scroll_into_view_if_needed()
                await pg.wait_for_timeout(350)
                await loc.screenshot(path=str(SHOTS / f"{name}-{tag}.png"))
            await ctx.close()
        await b.close()

asyncio.run(main())
