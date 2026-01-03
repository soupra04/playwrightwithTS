import { test, expect, chromium, } from '@playwright/test';

test('assertion test', async ({page}) => {

   
  await page.goto("https://demowebshop.tricentis.com/");

  //assertions

  //auto retrying assertion
  await expect(page).toHaveURL("https://demowebshop.tricentis.com/");

  //auto retry wait for the element to be visible 
  await expect(page.locator('text=Welcome to our store')).toBeVisible({timeout: 10000});


  //non retrying assertion
  const title = await page.title();
  expect(title.includes('Demo Web Shop')).toBeTruthy() ; //no auto retry

  const welcomeText = await page.locator('text=Welcome to our store').textContent();
  expect(welcomeText).toContain('Welcome'); // no retrying
  //actions
  await page.locator("//input[@id='small-searchterms']").fill("Laptop",{force:true}); //search box //force:true will perform without checking any assertions
  await page.locator("//input[@value='Search']").click(); //search box


});