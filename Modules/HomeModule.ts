import { Page } from "@playwright/test";
import { HomePage } from "../Pages/HomePage.ts";
/*
export class HomeModule {

    private homePage: HomePage;

    constructor(page: Page) {
        this.homePage = new HomePage(page);
    }

    async getLogoutText() {

       return await this.homePage.getLogoutText();

    }
} */
// updated for fixture
    export class HomeModule {

    constructor(private homePage: HomePage) 
    {

    }

    async getLogoutText() {
        return await this.homePage.getLogoutText();
    }

    async getproductdetails() {
        return await this.homePage.viewproduct();
    }
}

