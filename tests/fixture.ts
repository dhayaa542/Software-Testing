import { test as base } from "@playwright/test";
import { chromium } from "playwright-extra";
import stealth from "puppeteer-extra-plugin-stealth";

chromium.use(stealth());

export const test = base.extend({
  page: async ({}, use) => {
    const browser = await chromium.launch({
      headless: false,
      slowMo: 2000,
      args: [
        "--disable-blink-features=AutomationControlled",
        "--disable-infobars"
      ],
      ignoreDefaultArgs: ["--enable-automation"]
    });

    const context = await browser.newContext({
      baseURL: "https://www.decathlon.de",
      viewport: null,
    });

    const page = await context.newPage();
    await use(page);

    await browser.close();
  },
});

export { expect } from "@playwright/test";
