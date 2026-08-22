import { test, expect, chromium } from "@playwright/test";

test('upload test', async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/upload");

    const upladBtn = await page.locator("#file-upload");

    await upladBtn.setInputFiles("C:/Users/SoupraMaity/Downloads/test.jpg");
     await page.waitForTimeout(5000);


     await page.getByRole('button',{ name : 'Upload'}).click();
     

    




})