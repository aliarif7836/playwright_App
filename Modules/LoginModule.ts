import { Page } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage.ts';
/*
export class LoginModule {

    private loginPage: LoginPage;

    constructor(private page: Page) {
        this.loginPage = new LoginPage(page);
    }

    async login(email: string, password: string) 
    {

        await this.loginPage.navigate();
        await this.loginPage.enterusername(email);

        await this.loginPage.enterpassword(password)

        await this.loginPage.clickloginbutton();
    }
}   */

// update for fixture use
export class LoginModule {

    constructor(private loginPage: LoginPage) {}

    async navigate() {
        await this.loginPage.navigate();
    }

    async enterusername(email: string) {
        await this.loginPage.enterusername(email);
    }

    async enterpassword(password: string) {
        await this.loginPage.enterpassword(password);
    }

    async clickloginbutton() {
        await this.loginPage.clickloginbutton();
    }
}