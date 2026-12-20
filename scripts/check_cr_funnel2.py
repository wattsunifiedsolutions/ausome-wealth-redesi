import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

SHOTS = Path("/tmp/browser/cr-funnel")


async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        ctx = await browser.new_context(viewport={"width": 1280, "height": 1800})
        page = await ctx.new_page()
        await page.goto("http://localhost:8080/credit-repair", wait_until="domcontentloaded")
        await page.wait_for_load_state("networkidle")
        await page.locator("#credit-plans").scroll_into_view_if_needed()
        await page.wait_for_timeout(1800)
        await page.locator("#credit-plans").screenshot(path=str(SHOTS / "5b-plans.png"))
        cards = await page.evaluate(
            """() => [...document.querySelectorAll('.dcf-select-card')].map(c => ({
              name: c.querySelector('h3').textContent,
              w: Math.round(c.getBoundingClientRect().width),
              h: Math.round(c.getBoundingClientRect().height),
              opacity: getComputedStyle(c).opacity,
              bg: getComputedStyle(c).backgroundColor,
              border: getComputedStyle(c).borderTopColor,
              cls: c.className
            }))"""
        )
        print(cards)
        await page.locator(".dcf-faq").scroll_into_view_if_needed()
        await page.wait_for_timeout(1200)
        await page.locator(".dcf-faq").screenshot(path=str(SHOTS / "6b-faq.png"))
        await page.locator(".dcf-faq-item summary").first.click()
        await page.wait_for_timeout(400)
        await page.locator(".dcf-faq").screenshot(path=str(SHOTS / "7b-faq-open.png"))
        await page.locator(".dcf-consult").scroll_into_view_if_needed()
        await page.wait_for_timeout(800)
        await page.locator(".dcf-consult").screenshot(path=str(SHOTS / "13-consult.png"))
        await browser.close()


asyncio.run(main())
