import {test as base} from "@playwright/test";
import {loginNinjaPage} from "../pages/loginPageMew";


 type myFixture = {
    
    loginNinjaPage : loginNinjaPage;
 }

 export const test = base.extend<myFixture> ({

    loginNinjaPage : async ({ page }, use) => {

        const lPage = new loginNinjaPage(page) ;
        lPage.openPage();
        lPage.loggedIn("soupra.cool+123@gmail.com", "12345678" );
        await use(lPage);


    }

 })

 export { expect } from '@playwright/test';