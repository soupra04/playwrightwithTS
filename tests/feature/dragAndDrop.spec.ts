import { test, expect, firefox, Browser, Page, Locator } from '@playwright/test';


test('drag and drop test', async ({ page }) => {

await page.goto("https://the-internet.herokuapp.com/drag_and_drop");

//single
// await page.locator("#column-a").dragTo(page.locator("#column-b"));

//multiple command
await page.locator("#column-a").hover();
await page.mouse.down();
await page.locator("#column-b");
await page.mouse.up();
await page.pause();



});