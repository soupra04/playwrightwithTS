import {test,expect} from '@playwright/test';
import {faker} from '@faker-js/faker';

test('Random Test Data', async ({ page }) => {

    const timeStamp = Date.now();
    const eml = `${timeStamp}@getMaxListeners.com`;

    const pwd = faker.internet.password();
    
    const random = Math.floor(Math.random()*100);
    //const pwd= `${random}12`;


    async function login (eml:string,pwd:string) {

        await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");
        await page.getByRole('textbox' , { name : 'E-Mail Address'}).fill(eml);
        await page.getByRole('textbox', {name: 'Password'}).fill(pwd);

    }

     
await login(eml, pwd);
});

