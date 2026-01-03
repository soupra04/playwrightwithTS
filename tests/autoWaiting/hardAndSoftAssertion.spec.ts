import { test, expect, chromium, } from '@playwright/test';

test('assertion test', async ({ page }) => {


    await page.goto("https://demowebshop.tricentis.com/");

    //hardAssertions
    //   await expect(page).toHaveTitle("Demo Web Shop");
    //   await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    //   const logo = await page.locator("//a[@href='https://academy.tricentis.com']");
    //   await expect(logo).toBeVisible();



    //soft Assertion
    await expect.soft(page).toHaveTitle("Demo Web Shop1");
    await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/");
    const logo = await page.locator("//a[@href='https://academy.tricentis.com']");
   // await expect.soft(logo).toBeVisible();


});