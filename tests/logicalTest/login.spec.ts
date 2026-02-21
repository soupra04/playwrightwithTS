import{test, expect} from "@playwright/test";

test("login test", async({page})=>{
    await page.goto("https://prwqa2-dev-ed.develop.my.salesforce.com/");

    const loginbt = page.getByRole('textbox', { name: 'Username' });
    await loginbt.fill("support@prwqa2.stratavar.com");

    const pwd = page.getByRole('textbox', { name: 'Password' });
    await pwd.fill("rafi@2024");

    const sbmt = page.getByRole('button', { name: 'Log In' });
    await sbmt.click();

    await page.waitForTimeout(3000);
    



})