import { test, expect, firefox, Browser, Page, Locator } from '@playwright/test';


test('login test', async ({ page }) => {

    await page.goto("https://selectorshub.com/xpath-practice-page/");

    await expect(page.getByRole('heading', { name: 'how to automate' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
    await page.getByRole('button', { name: 'Submit' }).click();


    // await page.pause();


});  