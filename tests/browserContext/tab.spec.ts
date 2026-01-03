import { test, expect, chromium, } from '@playwright/test';

test('tab test', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext(); //from browser we create new context and from context we create new page and from page we are launching browser
    const parentpage = await context.newPage();
    await parentpage.goto("https://testautomationpractice.blogspot.com/");


    //these two lines, I want to perform parallely and both return promise  so we can use promise.all method

    // context.waitForEvent('page'); // it will capture the event // this promist can be pending , fulfilled , rejected
    // parentpage.getByRole('button', { name: 'New Tab' }).click(); 
    const [childPage] = await Promise.all([context.waitForEvent('page'), parentpage.getByRole('button', { name: 'New Tab' }).click()]);


    //swaitch between pages and get titles
    const pages = context.pages();
    console.log("no of pages created inside one context: ", pages.length);

    //approach 1
    const parentTitle = await pages[0]?.title();
    const childTitle = await pages[1]?.title();

    console.log("Title of the parent page:", parentTitle);
    console.log("Title of the child page:", childTitle);

    //approach 2

    console.log("title (2nd) of the parent page: ", await parentpage.title());
    console.log("title (2nd) of the child page: ", await childPage.title());

    // await page.pause();



})
