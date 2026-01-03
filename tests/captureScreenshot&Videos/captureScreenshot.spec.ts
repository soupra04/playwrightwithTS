import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {


    await page.goto('https://demowebshop.tricentis.com/');

    const timeStamp = Date.now();

    //page screenshot
    await page.screenshot({ path: 'screenshots/' + 'homepage' + timeStamp + '.png' })

    //fullPageScreenshot
    await page.screenshot({ path: 'screenshots/' + 'homepage' + timeStamp + '.png', fullPage: true })

    //specific locator screenshots
    const logo = await page.locator("img[alt='Tricentis Demo Web Shop']");

    await logo.screenshot({
        path: 'screenshots/' + 'logo_' + timeStamp + '.png'
    });



});

//this is only when test case is failed
test('scrrenshot on failed test case', async ({ page }) => {

  
  await page.goto("https://demowebshop.tricentis.com/");

  await expect(page).toHaveURL("https://demowebshop.tricentis.com1/")
  



});