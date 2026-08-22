import {test,expect} from "@playwright/test";
import { log } from "console";
test('custom web component' , async ({page})=> {

    await page.goto("https://webcomponents.shopify.dev/playground?utm_source=chatgpt.com&view=editor&preset=product-cards-discover")
   const shopifytextLocator = page.locator('shopify-store');
   await shopifytextLocator.waitFor();
   const count = await shopifytextLocator.count();
   console.log("total count is :" +  count)
    
})