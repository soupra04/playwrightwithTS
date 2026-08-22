import {test,expect}  from "@playwright/test";
import { LoginPage } from '../../pages/loginPageSauce';

test('login Test', async({page})=> {

const loginPage = new LoginPage(page);
await loginPage.gotoLoginPage("https://www.saucedemo.com/");
await loginPage.login('standard_user','secret_sauce');
await loginPage.verifyLoginSuccess();



})