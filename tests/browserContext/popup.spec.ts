import { test, expect, chromium, } from '@playwright/test';

test('tab test', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext(); //from browser we create new context and from context we create new page and from page we are launching browser
    const parentpage = await context.newPage();
    await parentpage.goto("https://testautomationpractice.blogspot.com/");

    const [childPage] = await Promise.all([parentpage.waitForEvent('popup'), parentpage.getByRole('button', { name: 'Popup Windows' }).click()]);
    const popupwindows = context.pages(); //each page will be stored as array
    console.log("number of poup: ", popupwindows.length);

    console.log(popupwindows[0]?.url());
    console.log(popupwindows[1]?.url());
    console.log(popupwindows[2]?.url());

    for (const v of popupwindows) {

        const tilte = await v.title();
        if (tilte.includes('playwright')) {
            await v.locator('.getStarted_Sjon').click();
            await v.close() ; // this will close only the pop up window

        }
    }
 
    await parentpage.pause();

});