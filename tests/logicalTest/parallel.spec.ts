import{test, expect} from "@playwright/test";

test("login test", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const name = page.getByRole('textbox', {name : 'Enter Name'});
    await name.fill("support@prwqa2.stratavar.com");

    const eml = page.getByRole('textbox', { name: 'Enter EMail' });
    await eml.fill("rafi@2024");
    
    const phn = page.getByRole('textbox', { name: 'Enter Phone' });
    await phn.fill("rafi@2024");



    const sbmt = page.getByRole('button', { name: 'Log In' });
    await sbmt.click();

    await page.waitForTimeout(3000);
    



})