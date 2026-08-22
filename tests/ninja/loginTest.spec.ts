import {test,expect}  from "@playwright/test";

import { loginNinjaPage} from "../../pages/loginPageMew";
import { login } from "../helper/login";


test('Real login', async({page})=> {


    const logn = new loginNinjaPage(page);

    await logn.openPage();
    await logn.loggedIn('soupra.cool+123@gmail.com','12345678');

    console.log( await page.title());



})
