import asyncio
from playwright.async_api import async_playwright

BASE = "http://localhost:8080"


async def run(width, height, tag):
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        ctx = await browser.new_context(viewport={"width": width, "height": height})
        page = await ctx.new_page()
        await page.goto(BASE + "/contact#general-contact-form", wait_until="domcontentloaded")
        await page.wait_for_load_state("networkidle")
        for ms in (300, 1200, 2500):
            await page.wait_for_timeout(ms)
            d = await page.evaluate(
                """() => {
                const form = document.getElementById('general-contact-form');
                const doc = document.documentElement;
                return {
                  y: Math.round(window.scrollY),
                  maxY: doc.scrollHeight - window.innerHeight,
                  formTop: Math.round(form.getBoundingClientRect().top),
                  titleTop: Math.round(document.getElementById('dra-general-form-title').getBoundingClientRect().top),
                  sm: getComputedStyle(form).scrollMarginTop,
                  headerH: Math.round((document.querySelector('header')||{getBoundingClientRect:()=>({height:0})}).getBoundingClientRect().height),
                };
              }"""
            )
            print(tag, ms, d)
        # also test manual scrollIntoView to see the achievable position
        d2 = await page.evaluate(
            """() => {
            const form = document.getElementById('general-contact-form');
            form.scrollIntoView({behavior:'instant', block:'start'});
            return {y: Math.round(window.scrollY), formTop: Math.round(form.getBoundingClientRect().top)};
          }"""
        )
        print(tag, "manual:", d2)
        await browser.close()


async def main():
    await run(1526, 1000, "desktop")
    await run(390, 844, "phone")


asyncio.run(main())
