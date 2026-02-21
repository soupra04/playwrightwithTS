import { test, expect, Locator } from "@playwright/test";

test('test webtables', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForSelector('#productTable');
    const table = page.locator(`//table[@id='productTable']`);
    const coloumns = page.locator(`//table[@id='productTable']/thead/tr/th`);
    const coloumnsCount = await coloumns.count();
    console.log(coloumnsCount);
    const rows = page.locator(`//table[@id='productTable']/tbody/tr`);
    const rowscount = await rows.count();
    console.log(rowscount);
    //print all product details using loop

    for (let i = 0; i < rowscount; i++) {
        let row = await rows.nth(i);
        const tds= row.locator('td');
        for (let j = 0; j < coloumnsCount; j++) {
            console.log(await tds.nth(j).textContent());

        }

    }


});