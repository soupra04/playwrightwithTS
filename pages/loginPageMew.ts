import {Locator, Page, expect} from "@playwright/test";

export class loginNinjaPage {

    readonly page:Page;
    readonly eml: Locator;
    readonly pwd: Locator;
    readonly login: Locator;

    constructor(page:Page) {
        this.page = page;
        this.eml = page.locator("#input-email");
        this.pwd = page.locator("#input-password");
        this.login = page.locator("input[type='submit']");

    }

    async openPage() {
        await this.page.goto("https://tutorialsninja.com/demo/index.php?route=account/login")
    }

    async loggedIn(emal:string, password:string){
        await this.eml.fill(emal);
      await this.pwd.fill(password);
      await this.login.click();

    }


}
