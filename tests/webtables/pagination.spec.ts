import { test, expect, Locator } from "@playwright/test";

test('test webtables', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForSelector('#productTable');
    const table = page.locator(`//table[@id='productTable']`);
    const coloumns = page.locator(`//table[@id='productTable']/thead/tr/th`);
    const coloumnsCount = await coloumns.count();
    console.log(coloumnsCount);
    const rows = page.locator(`//table[@id='productTable']/tbody/tr`);
    const rowscount = await  rows.count();
    console.log(rowscount);
    //print all product details using loop

    const pages = await page.locator('.pagination li a');
    const pageCount = await pages.count();

    for (let p = 0; p < pageCount; p++) {
        if (p > 0) {
            await pages.nth(p).click();
        }
        for (let i = 0; i < rowscount; i++) {
            let row =  rows.nth(i);
            const tds = row.locator('td');
            for (let j = 0; j < coloumnsCount; j++) {
                console.log(await tds.nth(j).textContent());

            }

        }

    }

     await page.waitForTimeout(3000);


});