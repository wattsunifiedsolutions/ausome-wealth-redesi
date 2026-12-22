import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

SHOTS = Path("/tmp/browser/sec2")
BASE = "http://localhost:8080"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        ctx = await b.new_context(viewport={"width": 390, "height": 844})
        pg = await ctx.new_page()
        await pg.goto(BASE + "/", wait_until="domcontentloaded")
        await pg.wait_for_load_state("networkidle")
        await pg.wait_for_timeout(600)
        vip = pg.locator("#main .services .service-card").nth(2)
        await vip.scroll_into_view_if_needed()
        await pg.wait_for_timeout(1200)
        box = await vip.bounding_box()
        print("vip box", box)
        await vip.screenshot(path=str(SHOTS / "vip-m390.png"))
        # story button
        btn = pg.locator("#main .dfb-btn")
        await btn.scroll_into_view_if_needed()
        await pg.wait_for_timeout(800)
        await btn.screenshot(path=str(SHOTS / "btn-m390.png"))
        print("btn text", await btn.inner_text(), "href", await btn.get_attribute("href"))
        await ctx.close()
        await b.close()

asyncio.run(main())
