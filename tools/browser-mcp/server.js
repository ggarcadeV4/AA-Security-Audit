import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { BrowserManager } from "./browser-manager.js";

const browser = new BrowserManager();

const server = new McpServer({
  name: "browser-mcp",
  version: "1.0.0",
});

// Tool 1: browser_navigate
server.tool(
  "browser_navigate",
  "Navigate the browser to a URL and wait for the page to load",
  {
    url: z.string().describe("The URL to navigate to"),
    waitUntil: z.enum(["load", "domcontentloaded", "networkidle0", "networkidle2"]).default("networkidle2").describe("When to consider navigation complete").optional(),
  },
  async ({ url, waitUntil }) => {
    try {
      const result = await browser.navigate(url, waitUntil || "networkidle2");
      return { content: [{ type: "text", text: result }] };
    } catch (e) {
      return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
    }
  }
);

// Tool 2: browser_screenshot
server.tool(
  "browser_screenshot",
  "Take a screenshot of the current page or a specific element",
  {
    selector: z.string().describe("Optional CSS selector to screenshot a specific element").optional(),
    fullPage: z.boolean().default(false).describe("Capture entire scrollable page").optional(),
  },
  async ({ selector, fullPage }) => {
    try {
      const base64 = await browser.screenshot(selector, fullPage || false);
      return { content: [{ type: "image", data: base64, mimeType: "image/png" }] };
    } catch (e) {
      return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
    }
  }
);

// Tool 3: browser_click
server.tool(
  "browser_click",
  "Click on an element identified by CSS selector",
  {
    selector: z.string().describe("CSS selector of the element to click"),
  },
  async ({ selector }) => {
    try {
      const result = await browser.click(selector);
      return { content: [{ type: "text", text: result }] };
    } catch (e) {
      return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
    }
  }
);

// Tool 4: browser_type
server.tool(
  "browser_type",
  "Type text into an input field identified by CSS selector",
  {
    selector: z.string().describe("CSS selector of the input element"),
    text: z.string().describe("Text to type"),
    clearFirst: z.boolean().default(true).describe("Clear the field before typing").optional(),
    pressEnter: z.boolean().default(false).describe("Press Enter after typing").optional(),
  },
  async ({ selector, text, clearFirst, pressEnter }) => {
    try {
      const result = await browser.type(selector, text, clearFirst ?? true, pressEnter ?? false);
      return { content: [{ type: "text", text: result }] };
    } catch (e) {
      return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
    }
  }
);

// Tool 5: browser_evaluate
server.tool(
  "browser_evaluate",
  "Execute JavaScript code in the browser page context and return the result",
  {
    script: z.string().describe("JavaScript code to execute in the page"),
  },
  async ({ script }) => {
    try {
      const result = await browser.evaluate(script);
      return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
    } catch (e) {
      return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
    }
  }
);

// Tool 6: browser_get_text
server.tool(
  "browser_get_text",
  "Extract the visible text content of the page or a specific element",
  {
    selector: z.string().describe("Optional CSS selector. Defaults to body.").optional(),
  },
  async ({ selector }) => {
    try {
      const result = await browser.getText(selector);
      return { content: [{ type: "text", text: result }] };
    } catch (e) {
      return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
    }
  }
);

// Tool 7: browser_scroll
server.tool(
  "browser_scroll",
  "Scroll the page in a specified direction",
  {
    direction: z.enum(["up", "down"]).default("down").describe("Scroll direction").optional(),
    amount: z.number().default(500).describe("Pixels to scroll").optional(),
    selector: z.string().describe("Optional CSS selector of scrollable container").optional(),
  },
  async ({ direction, amount, selector }) => {
    try {
      const result = await browser.scroll(direction || "down", amount || 500, selector);
      return { content: [{ type: "text", text: result }] };
    } catch (e) {
      return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
    }
  }
);

// Tool 8: browser_close
server.tool(
  "browser_close",
  "Close the browser instance and free resources",
  {},
  async () => {
    try {
      await browser.close();
      return { content: [{ type: "text", text: "Browser closed." }] };
    } catch (e) {
      return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
    }
  }
);

// Connect via stdio transport
const transport = new StdioServerTransport();
await server.connect(transport);
