import { test, expect} from '@playwright/test';

//test data
const searchItems:string[] = ['laptop','gift card','smartphone','monitor'];

//using for-of loop
// for(const item of searchItems) {
//     test(`search product ${item}`,  async({page})=> {

//     await page.goto("https://demowebshop.tricentis.com/");
//     await page.locator("#small-searchterms").pressSequentially(item);
//     await page.locator("input[value='Search']").click();
//    const productItems = page.locator(".product-item");
//     await expect(productItems.first()).toBeVisible();

// })

// }
/////////////////////////////////////////////////////
//using forEach function
/*
searchItems.forEach((item)=> {

test(`search product ${item}`,  async({page})=> {

    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("#small-searchterms").pressSequentially(item);
    await page.locator("input[value='Search']").click();
   const productItems = page.locator(".product-item");
    await expect(productItems.first()).toBeVisible();

})
})
*/

test.describe("searching items", async()=> {
    searchItems.forEach((item)=> {

test(`search product ${item}`,  async({page})=> {

    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("#small-searchterms").pressSequentially(item);
    await page.locator("input[value='Search']").click();
   const productItems = page.locator(".product-item");
    await expect(productItems.first()).toBeVisible();

})
})
})