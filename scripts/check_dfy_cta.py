import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

SCREENSHOTS = Path("/tmp/browser/dfy_cta/screenshots")
SCREENSHOTS.mkdir(parents=True, exist_ok=True)

async def main():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        
        # 1. Desktop check (1478px)
        context = await browser.new_context(viewport={"width": 1478, "height": 1000})
        page = await context.new_page()
        await page.goto("http://localhost:8080/diy-credit-repair", wait_until="networkidle")
        
        section = page.locator(".dfy-mock-section")
        await section.scroll_into_view_if_needed()
        await page.wait_for_timeout(600)
        await section.screenshot(path=str(SCREENSHOTS / "desktop_section.png"))
        print("Desktop section screenshot saved:", SCREENSHOTS / "desktop_section.png")
        await context.close()

        # 2. Mobile check (390px)
        mobile_context = await browser.new_context(viewport={"width": 390, "height": 844})
        mobile_page = await mobile_context.new_page()
        await mobile_page.goto("http://localhost:8080/diy-credit-repair", wait_until="networkidle")
        
        mobile_section = mobile_page.locator(".dfy-mock-section")
        await mobile_section.scroll_into_view_if_needed()
        await mobile_page.wait_for_timeout(600)
        await mobile_section.screenshot(path=str(SCREENSHOTS / "mobile_section.png"))
        print("Mobile section screenshot saved:", SCREENSHOTS / "mobile_section.png")
        await mobile_context.close()

        await browser.close()

asyncio.run(main())
