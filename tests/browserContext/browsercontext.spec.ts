import { test, expect, chromium, firefox, webkit } from '@playwright/test';

// test('browser context', async({context})=> {
//     const page = await context.newPage();
//     await page.goto("https://www.flipkart.com/");

// })

test('browser context', async () => {
 //if you are passing browser then dont need to pass in the function , same goes for context and page 
    const browser = await chromium.launch();
    //const browser = await firefox.launch();
    //const browser = await webkit.launch();
    const context = await browser.newContext(); //from browser we create new context and from context we create new page and from page we are launching browser
    const page1 = await context.newPage();
    const page2 = await context.newPage();
//we created one contxt but created two pages
    await page1.goto("https://www.flipkart.com/");
    await expect(page1).toHaveTitle("Online Shopping India Mobile, Cameras, Lifestyle &amp; more Online @ Flipkart.com");
    await page2.goto("https://www.amazon.in/");
   await expect(page2).toHaveTitle("amazon");

    console.log("no of pages created inside one context: ", context.pages().length);

    await page1.waitForTimeout(5000);
    await page2.waitForTimeout(5000);



})