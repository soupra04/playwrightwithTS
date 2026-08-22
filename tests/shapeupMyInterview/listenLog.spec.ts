import {test, expect} from '@playwright/test';
import { log } from 'console';

test.skip('listen to console logs', async ({page}) => {
    page.on('console' , msg => {
       console.log(`[${msg.type()}] ${msg.text()}`);       
    });
    await page.goto('https://tutorialsninja.com/demo/');

});

test('check console error while login', async({page})=>{

    const consoleerror : string [] = [];

    page.on('console', msg => {
         console.log(`[${msg.type()}] ${msg.text()}`);
         console.log(msg.type());

         if(msg.type()==="error") {
            consoleerror.push(msg.text());
         }
    })
    

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");
    await page.getByRole('textbox' , { name : 'E-Mail Address'}).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', {name: 'Password'}).fill('123456789');
    await page.getByRole('button', {name: 'Login'}).click();
   await expect(page).toHaveURL(/account\/account/);        
    
})