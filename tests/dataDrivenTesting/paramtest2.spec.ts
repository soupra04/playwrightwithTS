import { test, expect, Locator } from '@playwright/test';

type LoginData = [string, string, 'valid' | 'invalid'];

const loginTestData: LoginData[] = [
    ["laura.taylor1234@example.com", "test123", "valid"],
    ["invaliduserexample@example.com", "test123", "invalid"],
    ["validuser@example.com", "test123", "invalid"],
    ["", "", "invalid"],
];


for (const [email, pwd, validity] of loginTestData) {

    test.describe('login data driven test', async () => {


        test(`login test ${email}`, async ({ page }) => {


            await page.goto("https://demowebshop.tricentis.com/login");
            await page.locator("#Email").fill(email);
            await page.locator("//input[@id='Password']").fill(pwd);
            await page.locator("//input[@value='Log in']").click();

            if (validity.toLowerCase() == 'valid') {

                const logoutlink = page.locator('.ico-logout');
                await expect(logoutlink).toBeVisible({ timeout: 5000 });

            } else {

                const errorMessage = page.locator("//li[normalize-space()='No customer account found']");
                await expect(errorMessage).toBeVisible({ timeout: 5000 });
                //user is still on the login page

                await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
            }

        })


    })




}



