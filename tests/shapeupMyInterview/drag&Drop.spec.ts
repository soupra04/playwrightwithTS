import { test, expect } from "@playwright/test"



test.fail('Drag and Drop', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/drag_and_drop");

    const source = await page.locator('#column-a');
    const target = await page.locator('#column-b');

    await source.dragTo(target);


})