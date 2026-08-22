import {test,expect}  from "@playwright/test"
import { log } from "console";

test("confirm" , async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    

    await page.on("dialog" , async (dialog) => {
        console.log("dialog type" + dialog.type());
        console.log("dialog message" + dialog.message());

        await dialog.dismiss();
    
    
    })

     await page.locator("//button[normalize-space()='Click for JS Confirm']").click();

     

})