import { test, expect} from "@playwright/test";
import { SignupPage } from "../../utils/signupPage";
import { TableClass } from "../../utils/TablePage";

test.beforeEach(async ({ page }) => {

    const signup = new SignupPage(page);
    await signup.navigate("http://localhost:3000/index.html");
    console.log("webPage is opened");
    console.log("page title" + await page.title());

})

 test('fetch all the data from the table', async ({ page }) => {

    const tablePage = new TableClass(page);
    await tablePage.printTableValue();




    })

    test('get particular cell value', async ({page}) => {

        const tablePage = new TableClass(page);
        await tablePage.getTheCellValue(2,2);

    
    })

     test('get particular all values from the columns', async ({page}) => {

        const tablePage = new TableClass(page);
        await tablePage.printTheColumnValue(2);

    
    })