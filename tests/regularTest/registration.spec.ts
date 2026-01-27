import { expect, test, firefox, Browser, Page, } from '@playwright/test';

test('registrattion test', async ({ page }) => {

    await test.step('launch browser', async () => {
        await page.goto("https://naveenautomationlabs.com/wp-login.php?action=register");
        await expect(page).toHaveTitle("Registration Form ‹ — WordPress");

    })

    await test.step('Fill up the registration page', async () => {
        const username = await page.locator("//input[@name='user_login']");
        await username.fill("soupra");
        const password = await page.locator("//input[@name='user_email']");
        await password.fill("soupra@gmail.com");
        const rgtrBtn = await page.locator("//input[@value='Register']");
        await rgtrBtn.click();
    })












});