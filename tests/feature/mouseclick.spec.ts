import { test, expect, firefox, Browser, Page, Locator } from '@playwright/test';


test('dropdown test', async ({ page }) => {

//     await page.goto("https://demo.guru99.com/test/simple_context_menu.html");
    
//     //double click
//    ///await page.getByText('Double-Click Me To See Alert').dblclick();

   

//    //right click
//     await page.getByText('right click me').click({button : 'right'});

await page.goto("https://the-internet.herokuapp.com/shifting_content");
await page.getByText('Example 1: Menu Element').click({modifiers : ["Shift"]});

await page.pause();

});