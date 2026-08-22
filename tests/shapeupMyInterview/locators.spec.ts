import { test, expect } from "@playwright/test"

test('locator', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/dropdown");

    const drpDwn = page.locator("//select[@id='dropdown']/option");
    const text = await drpDwn.allInnerTexts();
    for (let li of text) {

        console.log("Inner Text : " + li);

    }

})

test('locator using count', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/dropdown");

    const drpDwn = page.locator("//select[@id='dropdown']/option");
    const count = await drpDwn.count();
    for(let i=0;i<count;i++) {
        const text = await drpDwn.nth(i).allInnerTexts();
        console.log("text :" + text );
    }

    await expect (drpDwn).toHaveText(['Please select an option' ,'Option 3', 'Option 2'])
})