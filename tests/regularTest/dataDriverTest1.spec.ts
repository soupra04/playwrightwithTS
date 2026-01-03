import{test,expect } from '@playwright/test';

type loginData = [string, string, 'valid' | 'invalid' ];


const loginTestData:loginData[] =[ 
    [ "soupra.cool+1234@gmail.com","12345678","valid"],
    [ "soupra.cool+1253@gmail.com","12345678","invalid"],

];


for(const [eml,pwd,validity] of loginTestData) {
 
test(`login test - ${eml}`, async ({ page }) => {

 await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

    await page.locator("//input[@id='input-email']").fill(eml);
    await page.locator("//input[@id='input-password']").pressSequentially(pwd);
    await page.locator("//input[@value='Login']").click();

    if(validity.toLowerCase()=='valid'){
        await page.locator("//span[normalize-space()='My Account']").click();
        await expect(page.locator("//ul[@class='dropdown-menu dropdown-menu-right']//a[normalize-space()='Logout']")).toBeVisible();
        await page.locator("//ul[@class='dropdown-menu dropdown-menu-right']//a[normalize-space()='Logout']").click();


    } else {
        await expect(page.locator("//div[@class='alert alert-danger alert-dismissible']")).toBeVisible();

    }


})


}

