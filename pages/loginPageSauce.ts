import { Page,Locator}  from "@playwright/test";

export class LoginPage{

    readonly page:Page;
    readonly username: Locator;
    readonly passwrod: Locator;
    readonly loginbtn : Locator;

    constructor(page: Page) {
        this.page = page;
        this.username =page.locator('#user-name');
        this.passwrod= page.locator('#password');
        this.loginbtn = page.locator('#login-button');

    }

    async gotoLoginPage(url:string) {

        await this.page.goto(url);
    }
    async login(usernm:string, pwd:string) {
        await this.username.fill(usernm);
        await this.passwrod.fill(pwd);
        await this.loginbtn.click();

    }

    async verifyLoginSuccess(){
        await this.page.waitForURL("https://www.saucedemo.com/inventory.html");
    }




}

