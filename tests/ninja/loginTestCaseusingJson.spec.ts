import {test,expect}  from "@playwright/test";

import { loginNinjaPage} from "../../pages/loginPageMew";

import fs from 'fs';

const jsonPath = "testData/loginDataforNinja.json"; //specify the path then parse the path

const loginDataD: any = JSON.parse(fs.readFileSync(jsonPath, 'utf-8')); //parsing the json file //this will return the login data from json format





for (const [eml, pwd, validity] of loginDataD) {

    test(`login with Json - ${validity} - ${eml}`, async ({ page }) => {

        const logD = new loginNinjaPage(page);

        await logD.openPage();
        await logD.loggedIn(eml, pwd);

    });

}