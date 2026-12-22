import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

SHOTS = Path("/tmp/browser/sec2")
BASE = "http://localhost:8080"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        ctx = await b.new_context(viewport={"width": 1526, "height": 1000})
        pg = await ctx.new_page()
        await pg.goto(BASE + "/", wait_until="domcontentloaded")
        await pg.wait_for_load_state("networkidle")
        await pg.wait_for_timeout(800)
        # scroll so section2 -> story -> tools boundary is in view
        await pg.evaluate("""() => {
            const s = document.querySelector('#main #our-story');
            window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY - 260);
        }""")
        await pg.wait_for_timeout(1400)
        await pg.screenshot(path=str(SHOTS / "flow-d1526.png"))
        await ctx.close()
        await b.close()

asyncio.run(main())
