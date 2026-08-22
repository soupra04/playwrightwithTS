import { log } from "console";
import { loginNinjaPage } from "../pages/loginPageMew";
import { searchPage } from "../pages/searchPageInNinja";
import { test as base } from "@playwright/test";


type myFixture = {

    loggedInSearchPage: searchPage;
}

export const test = base.extend<myFixture>({

    loggedInSearchPage: async ({ page }, use) => {

        const login = new loginNinjaPage(page);
        await login.openPage();
        await login.loggedIn('soupra.cool+123@gmail.com', '12345678');

        const search = new searchPage(page);
       await  search.gotoHoMePage();
        await use(search);








    }

})