import{test, expect, Locator} from "@playwright/test" ;

test('test webtables', async({page})=> {

    await page.goto("https://testautomationpractice.blogspot.com/");
   await page.waitForSelector('#productTable');
    const table =  page.locator(`//table[@id='productTable']`);
    const coloumns =  page.locator(`//table[@id='productTable']/thead/tr/th`);
    const coloumnsCount =await coloumns.count();
    console.log(coloumnsCount);
    const rows =  page.locator(`//table[@id='productTable']/tbody/tr`);
    const rowscount= await rows.count();
    console.log(rowscount);

    expect(coloumnsCount).toBe(4);
    expect(rowscount).toBe(5);

    const checkboxes =  page.locator(`//table[@id='productTable']/tbody/tr/td/input[@type='checkbox']`);
    const names =  page.locator(`//table[@id='productTable']/tbody/tr/td[2]`);
    for(let i=0;i<rowscount;i++) {
        let row = rows.nth(i);
        const name= (await names.nth(i).innerText()).trim();
        if(name=='Laptop'){
            await checkboxes.nth(i).check();
            console.log("checkbox is checked");
            break;
        }

    }

    //second option

   const matchbox = rows.filter({
        has: page.locator('td'),
        hasText: 'Laptop'
        } )
    
  matchbox.locator('input').check();
  console.log("matchbox is checked based on second method")
  
    



})