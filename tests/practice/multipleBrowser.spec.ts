import { test, expect, chromium } from "@playwright/test";

test(' multiple browser', async () => {

    const browser = await chromium.launch();

    const context1 = await browser.newContext();
    const context2 = await browser.newContext();

    const page5 = await context1.newPage();
    await page5.goto("https://www.google.com/");

     await page5.waitForTimeout(5000);
    const page15 = await context2.newPage();
     await page15.goto("https://www.facebook.com/");
    await page15.waitForTimeout(5000);

})