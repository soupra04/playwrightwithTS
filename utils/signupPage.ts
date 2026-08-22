import { Locator, Page } from '@playwright/test';
import { log } from 'console';
import { BasePage } from './BasePage';

export class SignupPage extends BasePage {
    page: Page;
    fname: Locator;
    lname: Locator;
    eml: Locator;
    phn: Locator;
    usrname: Locator;
    sbmtbtn: Locator;
    notification : Locator;
    errormsg : Locator;

    constructor(page: Page) {
        super(page);

        this.page = page;
        this.fname = page.locator('#firstName');
        this.lname = page.locator('#lastName');
        this.eml = page.locator('#email');
        this.phn = page.locator('#phone');
        this.usrname = page.locator('#username');
        this.sbmtbtn = page.getByRole('button', { name: 'Sign up' });
        this.notification = page.getByText('Welcome!', { exact: true });
        this.errormsg = page.locator('#errFirstName');



    }

    async navigate(url: string) {

        await this.page.goto(url);

    }

    async fnameClick() {

        await this.clickele(this.fname);

    }

    async lnameClick() {

        await this.clickele(this.lname);
    }

    async emClick() {
      
        await this.clickele(this.eml);
    }

    async phnClick() {
        await this.clickele(this.phn);
    }

    async usernameClick() {
        await this.clickele(this.usrname);
    }

    async subtmBtnClick() {
        await this.clickele(this.sbmtbtn);
    }

    async fnameFill(value: String) {
        await this.fill(this.fname, value);

    }
    async lnameFill(value: String) {
        await this.fill(this.lname, value);

    }
    async emlFill(value: String) {
        await this.fill(this.eml, value);

    }
    async phnFill(value: string) {
        await this.fill(this.phn, value);

    }
    async usernameFill(value: String) {
        await this.fill(this.usrname, value);

    }

    async 










}