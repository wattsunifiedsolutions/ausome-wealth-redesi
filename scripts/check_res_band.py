import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

SHOTS = Path("/tmp/browser/res-band")
SHOTS.mkdir(parents=True, exist_ok=True)
BASE = "http://localhost:8080"


async def run(width, height, tag):
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        ctx = await browser.new_context(viewport={"width": width, "height": height})
        page = await ctx.new_page()
        errs = []
        page.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errs.append(str(e)))

        resp = await page.goto(BASE + "/resources", wait_until="domcontentloaded")
        print(tag, "/resources status", resp.status)
        await page.wait_for_load_state("networkidle")
        await page.wait_for_timeout(600)

        band = page.locator("section.rd2-paths")
        await band.scroll_into_view_if_needed()
        await page.wait_for_timeout(400)

        info = await page.evaluate(
            """() => {
            const band = document.querySelector('section.rd2-paths');
            const bandBox = band.getBoundingClientRect();
            const h2 = band.querySelector('h2');
            const rule = band.querySelector('.rd2-eyebrow-rule');
            const line = band.querySelector('.rd2-path-line');
            const cta = band.querySelector('a.rd2-path-cta');
            const cs = getComputedStyle(band);
            return {
              bandText: band.innerText.replace(/\\n+/g,' | '),
              eyebrowCount: band.querySelectorAll('.rd2-eyebrow').length,
              hasPickText: /PICK YOUR PATH/i.test(band.innerText),
              paddingTop: cs.paddingTop,
              paddingBottom: cs.paddingBottom,
              bandHeight: Math.round(bandBox.height),
              ruleToHeading: Math.round(h2.getBoundingClientRect().top - rule.getBoundingClientRect().bottom),
              headingFontSize: getComputedStyle(h2).fontSize,
              lineText: line ? line.innerText : null,
              ctaText: cta ? cta.innerText : null,
              ctaHref: cta ? cta.getAttribute('href') : null,
              ctaHeight: cta ? Math.round(cta.getBoundingClientRect().height) : null,
              docOverflow: document.documentElement.scrollWidth - window.innerWidth,
            };
          }"""
        )
        print(tag, "band:", info)
        await page.screenshot(path=str(SHOTS / f"band-{tag}.png"))

        # click CTA and check landing
        await page.locator("a.rd2-path-cta").first.click()
        await page.wait_for_load_state("networkidle")
        await page.wait_for_timeout(1200)
        landing = await page.evaluate(
            """() => {
            const form = document.getElementById('general-contact-form');
            const title = document.getElementById('dra-general-form-title');
            const sel = document.getElementById('general-message');
            const labels = [...document.querySelectorAll('.dra-general-fields label')].map(l => {
              const r = l.getBoundingClientRect();
              const cs = getComputedStyle(l);
              return {text: l.innerText.split('\\n')[0], w: Math.round(r.width), h: Math.round(r.height),
                      sh: l.scrollHeight, ch: l.clientHeight, fontSize: cs.fontSize,
                      overflowX: Math.round(l.scrollWidth - l.clientWidth)};
            });
            const s = sel ? getComputedStyle(sel) : null;
            return {
              url: location.href,
              hash: location.hash,
              formTop: form ? Math.round(form.getBoundingClientRect().top) : null,
              titleTop: title ? Math.round(title.getBoundingClientRect().top) : null,
              formAnchorExists: !!form,
              scrollY: Math.round(window.scrollY),
              selectName: sel ? sel.getAttribute('name') : null,
              selectId: sel ? sel.id : null,
              required: sel ? sel.required : null,
              options: sel ? [...sel.options].map(o => o.text + '=' + o.value) : null,
              selectH: sel ? Math.round(sel.getBoundingClientRect().height) : null,
              selectFont: s ? s.fontSize : null,
              labels,
              docOverflow: document.documentElement.scrollWidth - window.innerWidth,
            };
          }"""
        )
        print(tag, "landing:", landing)
        await page.screenshot(path=str(SHOTS / f"contact-{tag}.png"))
        print(tag, "console errors:", errs)
        await browser.close()


async def main():
    await run(1526, 1000, "desktop")
    await run(390, 844, "phone")


asyncio.run(main())
