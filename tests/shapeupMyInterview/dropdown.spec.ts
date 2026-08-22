import {test,expect} from '@playwright/test';


test('dropdown test', async ({ page }) => {

  await page.goto("https://the-internet.herokuapp.com/dropdown");

  //await page.locator('#dropdown').selectOption('Option 2');

  await page.locator('#dropdown').selectOption({index : 1});
});