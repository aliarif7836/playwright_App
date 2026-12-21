
import { Page } from "@playwright/test";

export class HomePage {

   private readonly page: Page;

    constructor(page: Page) 
    {
        this.page = page;
    }

    private readonly logoutcta = () => this.page.locator("a[href='/logout']");
    private readonly productdetails=()=>this.page.locator("(//ul[@class='nav nav-pills nav-justified'])[1]");

    async getLogoutText() {
        await this.logoutcta().waitFor({ state: "visible" });
        return await this.logoutcta().textContent();
    }

    async viewproduct() {
        await this.productdetails().waitFor({ state: "visible" });
        return await this.productdetails().click();
    }


}


