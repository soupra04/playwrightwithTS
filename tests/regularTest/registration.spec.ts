import { expect, test,firefox,Browser, Page, } from '@playwright/test';

test('registrattion test', async ({})=> {

   const browser: Browser = await firefox.launch({headless : false});
   const page : Page =await browser.newPage();
    await page.goto("https://naveenautomationlabs.com/wp-login.php?action=register");
    await expect(page).toHaveTitle("Registration Form ‹ — WordPress");
    const username =  await page.locator("//input[@name='user_login']");
    await username.fill("soupra");
    const password = await page.locator("//input[@name='user_email']");
    await password.fill("soupra@gmail.com");
    const rgtrBtn =  await page.locator("//input[@value='Register']");
    await rgtrBtn.click();
    

    

    



});