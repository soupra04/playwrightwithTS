import { Page, expect } from "@playwright/test";

export async function login(page: Page) {

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");
    const username = page.getByRole('textbox', { name: 'E-Mail Address' });
    await username.fill("soupra.cool+123@gmail.com");
    const pwd = page.getByRole('textbox', { name: 'Password' });
    await pwd.fill("12345678");
    const loginbtn = page.getByRole('button', { name: 'Login' });
    await loginbtn.click();
    await expect(page).toHaveTitle(/My Account/);


};