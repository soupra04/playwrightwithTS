import { test, expect } from "@playwright/test";
import { SignupPage} from "../../utils/signupPage";
import { sign } from "crypto";


test.beforeEach(async ({ page }) => {

    const signup = new SignupPage(page);
    await signup.navigate("http://localhost:3000/index.html");
    console.log("webPage is opened");
    console.log("page title" + await page.title());

})

test.describe('login test', () => {


    test('get the title of the page', async ({ page }) => {
        await expect(page).toHaveTitle('Interactive Sign Up');
    })


    test('sign up test', async ({ page }) => {

        const signup = new SignupPage(page);

        await signup.fnameClick();
        await signup.fnameFill("Soupra");

         await signup.lnameClick();
        await signup.lnameFill("Maity");

         await signup.emClick();
        await signup.emlFill("soupra@ex.com");

         await signup.phnClick();
        await signup.phnFill("9038479977");

         await signup.usernameClick();
        await signup.usernameFill("soupramaity");

         await signup.subtmBtnClick();
       
        console.log(" sign up button is clicked")


    })

    test('click sign up button without filling up the form', async ({ page }) => {
        
        const signup = new SignupPage(page);
        await signup.subtmBtnClick();
        console.log(" sign up button is clicked");
        await expect(signup.errormsg).toBeVisible();



    })
    test('sign up test 2', async ({ page }) => {

    })

    test('sign up test 5', async ({ page }) => {

    })



})