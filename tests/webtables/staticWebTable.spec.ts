import{test, expect} from "@playwright/test";

test('fetch data',async({page})=> {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const table = page.locator(`//table[@name='BookTable']`);

    const rows = page.locator(`//table[@name='BookTable']/tbody/tr`);
    const rowsCount= await rows.count();
    console.log("rows counts are" + rowsCount);

    const columns = page.locator(`//table[@name='BookTable']/tbody/tr/th`);
    const columnCount = await columns.count();
    console.log("Columns counts are" + columnCount);

//    const matchfield = rows.filter ({
//     has:page.locator('td'),
//     hasText: 'Master In Java'


//    })
//    const price = (await (await matchfield.locator("td:nth-child(4)")).innerText()).trim();
//    console.log(price);

const prices = page.locator(`//table[@name='BookTable']/tbody/tr/td[last()]`);
let sum: number = 0;

for(let i=0;i<rowsCount-1;i++) {
    const pricevalue = (await prices.nth(i).innerText()).trim();
    console.log(pricevalue);
    const  pricenumber :number= Number(pricevalue);
    sum = sum + pricenumber;

}
console.log(sum);

 

})