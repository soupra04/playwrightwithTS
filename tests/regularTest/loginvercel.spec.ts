import {test,expect} from "@playwright/test";

test('login test', async({page}) => {
    await page.goto("https://interactive-signup.vercel.app/");
    await page.pause();

})