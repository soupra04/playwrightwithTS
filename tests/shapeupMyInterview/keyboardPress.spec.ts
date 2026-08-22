import { test, expect } from '@playwright/test';
import { log } from 'console';

test('keyboard press', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/key_presses");

    await page.locator('#target').press('K');
    const result = await page.locator('#result');
    const textWritten = await result.textContent();
    console.log(" test written : " + textWritten);

    await page.locator('#target').press('Backspace');

    const textWritten2 = await result.textContent();
    console.log(" test written : " + textWritten2);

    await page.locator('#target').pressSequentially('Soupra');

    const textWritten3 = await result.textContent();
    console.log(" test written : " + textWritten3);


})

test('mouuseHover', async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/hovers");

    const img1 = page.getByAltText('User Avatar');
    
   
     const imgCount =  await img1.count();

     for(let i=0;i<imgCount;i++){
        const imgtext = await img1.nth(i).getAttribute('alt')

        console.log("name of each image" + imgtext)


     }



})

test('mouuseHover in another option', async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/hovers");

    const username = page.locator("//div[@class='figcaption']/h5");
    
   
     const usercount =  await username.count();

     for(let i=0;i<usercount;i++){
        const imgtext = await username.nth(i).textContent();

        //console.log("name of each image" + imgtext)

        if(imgtext?.trim()==='name: user2'){

            const img1 = page.getByAltText('User Avatar');
            await img1.nth(i).click();
            console.log("picture is clicked")
        }


     }



})
