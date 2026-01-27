import { test, expect, firefox, Browser, Page, Locator } from '@playwright/test';


test('login test', async () => {
  const browser: Browser = await firefox.launch({ headless: false });
  const page: Page = await browser.newPage();
  await page.goto("https://naveenautomationlabs.com/wp-login.php");
  const eml: Locator = await page.locator("//input[@name='log']");   // using xpath
  //await page.locator('id=user_login'); //using id
  //classname
  //const eml:Locator = await page.locator('.input');  //using class name
  const pwd: Locator = await page.locator("//input[@name='pwd']");
  const lgnBtn: Locator = await page.locator("//input[@name='wp-submit']");

  await eml.fill("pwtest@opencart.com");
  await pwd.fill("playwright@123");
  await lgnBtn.click();

  await new Promise(() => { });  // prevents your scripts from closing

  const title = await page.title();
  console.log(title);

  await page.screenshot({ path: 'homepage.png' });
  expect(title).toEqual("My Account");
  await browser.close();


});