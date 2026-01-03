import {  test, expect} from '@playwright/test';

test('enter character', async({page})=>  {

    await page.goto("https://www.flipkart.com/");
    await page.getByPlaceholder("Search for Products, Brands and More").pressSequentially("S25 ultra", {delay: 500});

    await page.pause();


});