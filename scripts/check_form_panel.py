import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

SHOTS = Path("/tmp/browser/res-band")
BASE = "http://localhost:8080"


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        for tag, w, h in (("desktop", 1526, 1000), ("phone", 390, 844)):
            ctx = await browser.new_context(viewport={"width": w, "height": h})
            page = await ctx.new_page()
            await page.goto(BASE + "/contact#general-contact-form", wait_until="domcontentloaded")
            await page.wait_for_load_state("networkidle")
            await page.wait_for_timeout(800)
            panel = page.locator(".dra-general-form-panel")
            await panel.screenshot(path=str(SHOTS / f"form-{tag}.png"))
            print("shot", tag)
            # select interaction check
            await page.locator("#general-message").select_option("Tax")
            val = await page.locator("#general-message").input_value()
            print(tag, "selected value:", val)
            await page.locator("#general-message").select_option("Credit")
            print(tag, "selected value:", await page.locator("#general-message").input_value())
            await ctx.close()
        await browser.close()


asyncio.run(main())
