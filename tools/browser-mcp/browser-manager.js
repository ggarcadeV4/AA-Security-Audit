import puppeteer from "puppeteer";

export class BrowserManager {
  constructor() {
    this.browser = null;
    this.page = null;
  }

  async ensureBrowser() {
    if (!this.browser || !this.browser.connected) {
      this.browser = await puppeteer.launch({
        headless: false,
        args: [
          "--no-sandbox",
          "--disable-setuid-sandbox",
          "--disable-dev-shm-usage",
          "--start-maximized",
        ],
        defaultViewport: null,
      });
      const pages = await this.browser.pages();
      this.page = pages[0] || await this.browser.newPage();
      await this.page.setUserAgent(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36"
      );
    }
    return this.page;
  }

  async navigate(url, waitUntil) {
    const page = await this.ensureBrowser();
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = "https://" + url;
    }
    await page.goto(url, { waitUntil, timeout: 30000 });
    const title = await page.title();
    return `Navigated to ${url}. Page title: "${title}"`;
  }

  async screenshot(selector, fullPage) {
    const page = await this.ensureBrowser();
    let screenshotOptions = { encoding: "base64", type: "png" };
    if (selector) {
      const element = await page.waitForSelector(selector, { timeout: 10000 });
      if (!element) throw new Error(`Element not found: ${selector}`);
      return await element.screenshot(screenshotOptions);
    } else {
      screenshotOptions.fullPage = fullPage;
      return await page.screenshot(screenshotOptions);
    }
  }

  async click(selector) {
    const page = await this.ensureBrowser();
    await page.waitForSelector(selector, { timeout: 10000 });
    await page.click(selector);
    return `Clicked element: ${selector}`;
  }

  async type(selector, text, clearFirst, pressEnter) {
    const page = await this.ensureBrowser();
    await page.waitForSelector(selector, { timeout: 10000 });
    if (clearFirst) {
      await page.click(selector, { clickCount: 3 });
      await page.keyboard.press("Backspace");
    }
    await page.type(selector, text, { delay: 30 });
    if (pressEnter) {
      await page.keyboard.press("Enter");
    }
    return `Typed "${text}" into ${selector}`;
  }

  async evaluate(script) {
    const page = await this.ensureBrowser();
    const result = await page.evaluate(`(async () => { ${script} })()`);
    return result;
  }

  async getText(selector) {
    const page = await this.ensureBrowser();
    const sel = selector || "body";
    const text = await page.evaluate((s) => {
      const el = document.querySelector(s);
      return el ? el.innerText : `Element not found: ${s}`;
    }, sel);
    const MAX_LENGTH = 50000;
    if (text.length > MAX_LENGTH) {
      return text.substring(0, MAX_LENGTH) + `\n\n[...truncated at ${MAX_LENGTH} characters]`;
    }
    return text;
  }

  async scroll(direction, amount, selector) {
    const page = await this.ensureBrowser();
    const pixels = direction === "up" ? -amount : amount;
    if (selector) {
      await page.evaluate((s, px) => {
        const el = document.querySelector(s);
        if (el) el.scrollBy(0, px);
      }, selector, pixels);
    } else {
      await page.evaluate((px) => window.scrollBy(0, px), pixels);
    }
    const scrollY = await page.evaluate(() => window.scrollY);
    return `Scrolled ${direction} by ${amount}px. Page is now at scrollY=${Math.round(scrollY)}`;
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      this.page = null;
    }
  }
}
