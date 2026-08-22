import {test, expect, chromium} from "@playwright/test";







test('test users action simulatenously ', async({browser})=> {

    const contex1 = await browser.newContext();
    const context2 = await browser.newContext();

    const page1 = await contex1.newPage();
    const page2 = await context2.newPage();

    await page1.goto("https://tutorialsninja.com/demo/index.php?route=account/login");
    await page2.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

})



test('login with user1 ', async({page})=> {

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

})
    
test('login with user2 ', async({page})=> {

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

})



