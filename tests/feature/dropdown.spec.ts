import { test, expect, firefox, Browser, Page, Locator } from '@playwright/test';


test('dropdown test', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/dropdown");
    const drpDown: Locator = page.locator('select#dropdown');
   // await drpDown.selectOption({ value: '1' });
    //await drpDown.selectOption({ label: 'Option 2' });
     await drpDown.selectOption({ index: 1 });

    //print all methods from the dropdown
    const alloptions = await page.$$('select#dropdown > option');  // this is the location of dropdown where you will find all options
    console.log(alloptions.length);


    //iterate through all options i the dropdown
    for(let v of alloptions){
        const textcontent = await v.textContent();
        console.log(textcontent);
        if(textcontent == 'Option 2') {
            await drpDown.selectOption({ value : '2'});
        }
    }

    await page.pause();




});
