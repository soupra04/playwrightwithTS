import { test, expect } from "@playwright/test";
import { LoginPage } from '../../pages/loginPageSauce';
import fs from 'fs';

const jsonPath = "testData/loginDataNew.json"; //specify the path then parse the path

const loginDataD: any = JSON.parse(fs.readFileSync(jsonPath, 'utf-8')); //parsing the json file //this will return the login data from json format


for (const { username, password, expected, run } of loginDataD) {

    if (!run) continue;

    test(`login with dyanmic data ${username}`, async ({ page }) => {
        

            const lognPage = new LoginPage(page);
            await lognPage.gotoLoginPage("https://www.saucedemo.com/");
            await lognPage.login(username, password);
        

    })



}