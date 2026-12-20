import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

S = Path("/tmp/browser/cr-cta")
S.mkdir(parents=True, exist_ok=True)


async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        p = await (await b.new_context(viewport={"width": 1280, "height": 1800})).new_page()
        errs = []
        p.on("pageerror", lambda e: errs.append(str(e)))
        await p.goto("http://localhost:8080/credit-repair", wait_until="domcontentloaded")
        await p.wait_for_load_state("networkidle")
        await p.wait_for_timeout(800)
        info = await p.evaluate(
            """() => {
          const plans = document.querySelector('#credit-plans');
          const rows = [...document.querySelectorAll('.dcf-cta-row')].map(r => r.textContent.trim());
          const btns = [...document.querySelectorAll('a.dcf-btn')].map(a => [a.textContent.trim(), a.getAttribute('href')]);
          const planCta = plans ? plans.querySelectorAll('.dcf-cta-row').length : -1;
          return { planCta, rows, btns,
                   mains: document.querySelectorAll('main').length,
                   overflow: document.documentElement.scrollWidth - window.innerWidth };
        }"""
        )
        print(info)
        await p.locator("#credit-plans").scroll_into_view_if_needed()
        await p.wait_for_timeout(600)
        await p.locator("#credit-plans").screenshot(path=str(S / "plans-desktop.png"))
        m = await (await b.new_context(viewport={"width": 390, "height": 1600})).new_page()
        await m.goto("http://localhost:8080/credit-repair", wait_until="domcontentloaded")
        await m.wait_for_load_state("networkidle")
        await m.wait_for_timeout(800)
        await m.locator("#credit-plans").scroll_into_view_if_needed()
        await m.wait_for_timeout(600)
        await m.locator("#credit-plans").screenshot(path=str(S / "plans-mobile.png"))
        print("mobile overflow", await m.evaluate("() => document.documentElement.scrollWidth - window.innerWidth"))
        print("errors", errs[:5])
        await b.close()


asyncio.run(main())
