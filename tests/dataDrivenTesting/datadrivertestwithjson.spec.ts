import { test, expect } from '@playwright/test';

import fs from 'fs';
//reading data from json

const jsonPath = "testData/data.json"; //specify the path then parse the path

const loginData: any = JSON.parse(fs.readFileSync(jsonPath, 'utf-8')); //parsing the json file //this will return the login data from json format



for (const [eml, pwd, validity] of loginData) {

    test(`login test - ${eml}`, async ({ page }) => {

        await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

        await page.locator("//input[@id='input-email']").fill(eml);
        await page.locator("//input[@id='input-password']").pressSequentially(pwd);
        await page.locator("//input[@value='Login']").click();

        if (validity.toLowerCase() == 'valid') {
            await page.locator("//span[normalize-space()='My Account']").click();
            await expect(page.locator("//ul[@class='dropdown-menu dropdown-menu-right']//a[normalize-space()='Logout']")).toBeVisible();
            await page.locator("//ul[@class='dropdown-menu dropdown-menu-right']//a[normalize-space()='Logout']").click();


        } else {
            await expect(page.locator("//div[@class='alert alert-danger alert-dismissible']")).toBeVisible();

        }


    })


}

