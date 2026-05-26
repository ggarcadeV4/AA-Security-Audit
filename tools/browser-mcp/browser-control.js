import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WS_FILE = path.join(__dirname, ".browser-ws-endpoint");
const SCREENSHOT_DIR = path.join(__dirname, "screenshots");

// Ensure screenshots directory exists
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

const command = process.argv[2];
const args = process.argv.slice(3);

async function getOrLaunchBrowser() {
  // Try to reconnect to existing browser
  if (fs.existsSync(WS_FILE)) {
    const wsEndpoint = fs.readFileSync(WS_FILE, "utf-8").trim();
    try {
      const browser = await puppeteer.connect({ browserWSEndpoint: wsEndpoint });
      const pages = await browser.pages();
      const page = pages[0] || await browser.newPage();
      return { browser, page, isNew: false };
    } catch {
      // Browser died, clean up and launch new
      fs.unlinkSync(WS_FILE);
    }
  }

  // Persistent profile directory — sessions/cookies survive across restarts
  const PROFILE_DIR = path.join(__dirname, "chrome-profile");
  if (!fs.existsSync(PROFILE_DIR)) {
    fs.mkdirSync(PROFILE_DIR, { recursive: true });
  }

  // Launch browser with persistent profile
  const browser = await puppeteer.launch({
    headless: false,
    userDataDir: PROFILE_DIR,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--start-maximized",
      "--disable-blink-features=AutomationControlled",
      "--disable-infobars",
    ],
    ignoreDefaultArgs: ["--enable-automation"],
    defaultViewport: null,
  });

  // Save WebSocket endpoint for reconnection
  fs.writeFileSync(WS_FILE, browser.wsEndpoint());

  const pages = await browser.pages();
  const page = pages[0] || await browser.newPage();

  // Force maximize the window using CDP
  try {
    const session = await page.createCDPSession();
    const { windowId } = await session.send("Browser.getWindowForTarget");
    await session.send("Browser.setWindowBounds", {
      windowId,
      bounds: { windowState: "maximized" },
    });
    await session.detach();
  } catch (e) {
    console.log("Note: Could not maximize via CDP:", e.message);
  }

  await page.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36"
  );

  // Remove webdriver flag to avoid bot detection
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
  });

  return { browser, page, isNew: true };
}

async function run() {
  if (!command) {
    console.log(`
Browser Control CLI
Usage: node browser-control.js <command> [args...]

Commands:
  launch                     Launch a visible Chrome browser
  navigate <url>             Navigate to a URL
  screenshot [filename]      Take a screenshot (saved to ./screenshots/)
  screenshot-full [filename] Take a full-page screenshot
  click <selector>           Click an element
  type <selector> <text>     Type text into an element
  scroll <up|down> [pixels]  Scroll the page
  text [selector]            Get text content of page or element
  eval <script>              Run JavaScript in the page
  status                     Check browser status and active sessions
  url                        Print the current page URL and title
  back                       Navigate back
  forward                    Navigate forward
  reload                     Reload the current page
  close                      Close the browser
    `);
    return;
  }

  const { browser, page, isNew } = await getOrLaunchBrowser();

  try {
    switch (command) {
      case "launch": {
        if (isNew) {
          console.log("Browser launched! Chrome window should be visible on your screen.");
        } else {
          console.log("Browser already running. Reconnected.");
        }
        console.log(`WebSocket: ${browser.wsEndpoint()}`);
        break;
      }

      case "navigate": {
        let url = args[0];
        if (!url) { console.error("Usage: navigate <url>"); break; }
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
          url = "https://" + url;
        }
        console.log(`Navigating to ${url}...`);
        await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 });
        const title = await page.title();
        const currentUrl = page.url();
        console.log(`Done! Page title: "${title}"`);
        console.log(`Current URL: ${currentUrl}`);
        break;
      }

      case "screenshot":
      case "screenshot-full": {
        const filename = args[0] || `screenshot-${Date.now()}.png`;
        const filepath = path.join(SCREENSHOT_DIR, filename);
        const fullPage = command === "screenshot-full";
        await page.screenshot({ path: filepath, fullPage, type: "png" });
        console.log(`Screenshot saved to: ${filepath}`);
        break;
      }

      case "click": {
        const selector = args[0];
        if (!selector) { console.error("Usage: click <selector>"); break; }
        await page.waitForSelector(selector, { timeout: 10000 });
        await page.click(selector);
        console.log(`Clicked: ${selector}`);
        break;
      }

      case "type": {
        const selector = args[0];
        const text = args.slice(1).join(" ");
        if (!selector || !text) { console.error("Usage: type <selector> <text>"); break; }
        await page.waitForSelector(selector, { timeout: 10000 });
        await page.click(selector, { clickCount: 3 });
        await page.keyboard.press("Backspace");
        await page.type(selector, text, { delay: 50 });
        console.log(`Typed "${text}" into ${selector}`);
        break;
      }

      case "scroll": {
        const direction = args[0] || "down";
        const amount = parseInt(args[1]) || 500;
        const pixels = direction === "up" ? -amount : amount;
        await page.evaluate((px) => window.scrollBy(0, px), pixels);
        const scrollY = await page.evaluate(() => window.scrollY);
        console.log(`Scrolled ${direction} by ${amount}px. scrollY=${Math.round(scrollY)}`);
        break;
      }

      case "text": {
        const selector = args[0] || "body";
        const text = await page.evaluate((s) => {
          const el = document.querySelector(s);
          return el ? el.innerText : `Element not found: ${s}`;
        }, selector);
        // Truncate for terminal readability
        const maxLen = 5000;
        console.log(text.length > maxLen ? text.substring(0, maxLen) + "\n...[truncated]" : text);
        break;
      }

      case "eval": {
        const script = args.join(" ");
        if (!script) { console.error("Usage: eval <javascript>"); break; }
        const result = await page.evaluate(`(async () => { ${script} })()`);
        console.log(JSON.stringify(result, null, 2));
        break;
      }

      case "status": {
        const currentUrl = page.url();
        const title = await page.title();
        console.log(`Browser Status:`);
        console.log(`  URL: ${currentUrl}`);
        console.log(`  Title: ${title}`);
        // Get all cookies and group by domain
        const client = await page.createCDPSession();
        const { cookies } = await client.send("Network.getAllCookies");
        const domains = {};
        for (const cookie of cookies) {
          const d = cookie.domain.replace(/^\./, "");
          domains[d] = (domains[d] || 0) + 1;
        }
        const sorted = Object.entries(domains).sort((a, b) => b[1] - a[1]);
        console.log(`  Active sessions (${cookies.length} cookies across ${sorted.length} domains):`);
        // Highlight key business services
        const KEY_SERVICES = [
          "google.com", "supabase.com", "github.com", "hostinger.com",
          "manus.im", "elevenlabs.io", "firebase.google.com",
          "console.cloud.google.com", "aistudio.google.com"
        ];
        for (const [domain, count] of sorted) {
          const isKey = KEY_SERVICES.some(s => domain.includes(s.replace(/\..+$/, "")));
          const marker = isKey ? " ★" : "";
          console.log(`    ${domain}: ${count} cookies${marker}`);
        }
        await client.detach();
        break;
      }

      case "url": {
        const currentUrl = page.url();
        const title = await page.title();
        console.log(`URL: ${currentUrl}`);
        console.log(`Title: ${title}`);
        break;
      }

      case "back": {
        await page.goBack({ waitUntil: "networkidle2", timeout: 15000 });
        console.log(`Navigated back. Now at: ${page.url()}`);
        break;
      }

      case "forward": {
        await page.goForward({ waitUntil: "networkidle2", timeout: 15000 });
        console.log(`Navigated forward. Now at: ${page.url()}`);
        break;
      }

      case "reload": {
        await page.reload({ waitUntil: "networkidle2", timeout: 30000 });
        console.log(`Page reloaded. URL: ${page.url()}`);
        break;
      }

      case "close": {
        await browser.close();
        if (fs.existsSync(WS_FILE)) fs.unlinkSync(WS_FILE);
        console.log("Browser closed.");
        break;
      }

      default:
        console.error(`Unknown command: ${command}`);
    }
  } catch (err) {
    console.error(`Error: ${err.message}`);
  }

  // Don't disconnect — keep browser alive for next command
  browser.disconnect();
}

run().catch(console.error);
