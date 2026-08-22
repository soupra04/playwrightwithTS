import {test,expect} from "@playwright/test";
import { log } from "console";

test("Hnadling pop up", async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    
    page.on("dialog", async (dialog)=> {
        console.log("dialog type" + dialog.type());
        console.log("message : " + dialog.message());  
        await dialog.accept();  

    });

    await page.locator("//button[normalize-space()='Click for JS Alert']").click();
    console.log(page.locator("//button[normalize-space()='Click for JS Alert']"));

})
