import { test, expect } from "@playwright/test";
import path from "path"; // 

test('focus on element', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    const ele = await page.locator("#singleFileInput");
    ele.focus();
    await page.waitForTimeout(5000);
   

})