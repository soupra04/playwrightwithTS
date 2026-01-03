import { test, expect, firefox, Browser, Page, Locator } from '@playwright/test';


test('dropdown test', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/hovers");
    // await page.getByAltText('User Avatar').first().hover();
    await page.getByText('user2').hover();
    await page.pause();


});