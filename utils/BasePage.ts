import {Page,Locator}  from "@playwright/test";
export class BasePage {

    page : Page;

    constructor(page:Page) {
        this.page = page;


    }
    

    async clickele(ele: Locator) {
        await ele.click();

    }

    async fill(ele : Locator, value : string) {

        await ele.fill(value);

    }
}