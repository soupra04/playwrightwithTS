import { test, expect } from '@playwright/test';


test.beforeEach('launching app', async ({page}) => {

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");
})

test('logoLext test', async ({ page }) => {

    await expect(page.locator("//a[normalize-space()='Qafox.com1']")).toBeVisible();



})

test('title test', async ({ page }) => {

    expect(await page.title()).toContain("Account Login");


})

test('login test', async ({ page }) => {

    await page.locator("//input[@id='input-email']").fill("soupra.cool+1234@gmail.com");
    await page.locator("//input[@id='input-password']").pressSequentially("12345678");
    await page.locator("//input[@value='Login']").click();
    await page.locator("//span[normalize-space()='My Account']").click();
    await expect(page.locator("//ul[@class='dropdown-menu dropdown-menu-right']//a[normalize-space()='Logout']")).toBeVisible();



})
