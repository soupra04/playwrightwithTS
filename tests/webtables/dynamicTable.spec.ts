import{test, expect} from "@playwright/test";

test('fetch data',async({page})=> {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const table = page.locator(`//table[@name='taskTable']`);

    const rows = page.locator(`//tbody[@id='rows']/tr`);
    const rowsCount= await rows.count();
    console.log("rows counts are" + rowsCount);

    const columns = page.locator(`//table[@id='taskTable']/thead/tr/th`);
    const columnCount = await columns.count();
    console.log("Columns counts are" + columnCount);

    for(let i=0;i<rowsCount;i++) {
        const row= rows.nth(i);
        const cells = row.locator("td");

        for(let j=0;j<columnCount;j++){
            const cellText = (await cells.nth(j).innerText()).trim();
            console.log(cellText);

        }


    }


  


});