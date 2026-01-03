import { test, expect, chromium, } from '@playwright/test';

test('tab test', async ({page}) => {

    test.setTimeout(50000); //local for this test
    test.slow();
  await page.goto("https://demowebshop.tricentis.com/");

  //assertions
  await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
  await expect(page.locator('text=Welcome to our store')).toBeVisible({timeout: 10000});

  //actions
  await page.locator("//input[@id='small-searchterms']").fill("Laptop",{force:true}); //search box //force:true will perform without checking any assertions
  await page.locator("//input[@value='Search']").click(); //search box


});