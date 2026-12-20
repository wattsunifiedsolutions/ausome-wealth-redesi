import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

SHOTS = Path("/tmp/browser/cr-funnel")
SHOTS.mkdir(parents=True, exist_ok=True)


async def shot(page, name):
    p = SHOTS / name
    await page.screenshot(path=str(p))
    print("screenshot:", p)


async def audit(page, label):
    data = await page.evaluate(
        """() => {
      const main = document.querySelector('main');
      const q = (s) => document.querySelector(s);
      const cs = (el) => el ? getComputedStyle(el) : null;
      const heroCopy = q('.dcf-hero-copy');
      const trust = q('.dcf-trust');
      const order = [...document.querySelectorAll('main > section, main > div')].map(e => e.className.split(' ')[0]);
      const prices = [...document.querySelectorAll('.dcf-select-cost strong')].map(e => e.textContent.trim());
      const planLinks = [...document.querySelectorAll('.dcf-select-card a')].map(a => a.getAttribute('href'));
      const faq = [...document.querySelectorAll('.dcf-faq-item')].map(d => d.querySelector('summary').textContent.trim());
      const ctas = [...document.querySelectorAll('.dcf-cta-row a, .dcf-hero .dcf-actions a, .dcf-consult a')].map(a => [a.textContent.trim(), a.getAttribute('href')]);
      const note = q('.dcf-note') ? q('.dcf-note').textContent.trim() : null;
      const foot = q('.dcf-footnote') ? q('.dcf-footnote').textContent.trim() : null;
      const heroImg = q('.dcf-hero > img');
      const hc = cs(heroCopy);
      return {
        order,
        heroPanel: hc ? {bg: hc.backgroundImage.slice(0,60), radius: hc.borderRadius, border: hc.borderTopColor, maxW: hc.maxWidth, w: Math.round(heroCopy.getBoundingClientRect().width)} : null,
        heroImgFilter: heroImg ? cs(heroImg).filter : null,
        heroBefore: heroImg ? getComputedStyle(q('.dcf-hero'), '::before').display : null,
        trustItems: trust ? [...trust.querySelectorAll('li')].map(li => li.textContent.trim()) : null,
        prices, planLinks, faq, ctas, note, foot,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        width: window.innerWidth,
        mainCount: document.querySelectorAll('main').length,
        footerCount: document.querySelectorAll('footer').length,
        faqSummaryH: [...document.querySelectorAll('.dcf-faq-item summary')].map(s => Math.round(s.getBoundingClientRect().height)),
      };
    }"""
    )
    print("=====", label, "=====")
    for k, v in data.items():
        print(f"{k}: {v}")


async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        ctx = await browser.new_context(viewport={"width": 1280, "height": 1800})
        page = await ctx.new_page()
        errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        page.on("console", lambda m: errs.append("console:" + m.text) if m.type == "error" else None)
        await page.goto("http://localhost:8080/credit-repair", wait_until="domcontentloaded")
        await page.wait_for_load_state("networkidle")
        await page.wait_for_timeout(600)
        await audit(page, "desktop 1280")
        await shot(page, "1-desktop-top.png")
        await page.locator(".dcf-hero").screenshot(path=str(SHOTS / "2-hero.png"))
        await page.locator(".dcf-trust").screenshot(path=str(SHOTS / "3-trust.png"))
        await page.locator(".dcf-process").screenshot(path=str(SHOTS / "4-process.png"))
        await page.locator("#credit-plans").screenshot(path=str(SHOTS / "5-plans.png"))
        await page.locator(".dcf-faq").screenshot(path=str(SHOTS / "6-faq.png"))
        await page.locator(".dcf-faq-item summary").first.click()
        await page.wait_for_timeout(300)
        await page.locator(".dcf-faq").screenshot(path=str(SHOTS / "7-faq-open.png"))

        m = await browser.new_context(viewport={"width": 390, "height": 1600})
        mp = await m.new_page()
        mp.on("pageerror", lambda e: errs.append("mobile:" + str(e)))
        await mp.goto("http://localhost:8080/credit-repair", wait_until="domcontentloaded")
        await mp.wait_for_load_state("networkidle")
        await mp.wait_for_timeout(600)
        await audit(mp, "mobile 390")
        await shot(mp, "8-mobile-top.png")
        await mp.locator(".dcf-hero").screenshot(path=str(SHOTS / "9-mobile-hero.png"))
        await mp.locator(".dcf-trust").screenshot(path=str(SHOTS / "10-mobile-trust.png"))
        await mp.locator("#credit-plans").screenshot(path=str(SHOTS / "11-mobile-plans.png"))
        await mp.locator(".dcf-faq").screenshot(path=str(SHOTS / "12-mobile-faq.png"))
        print("errors:", errs[:10])
        await browser.close()


asyncio.run(main())
