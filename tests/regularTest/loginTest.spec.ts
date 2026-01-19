import { test, expect } from '@playwright/test';
import { title } from 'process';

test('login test', async ({ page }) => {
    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");
    await page.locator("//input[@id='input-email']").fill("soupra.cool+123@gmail.com");
    await page.locator("//input[@id='input-password']").fill("12345678");
    await page.locator("//input[@value='Login']").click();
    await expect(page).toHaveTitle("My Account");
    //await expect (title).toEqual("My Account");
    await expect(page).toHaveURL("https://tutorialsninja.com/demo/index.php?route=account/account");
})