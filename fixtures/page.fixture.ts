
import { test as base} from "@playwright/test";

import { LoginPage } from "../Pages/LoginPage.ts";
import { HomePage } from "../Pages/HomePage.ts";

export type PageFixtures = {
    loginPage: LoginPage;
    homePage: HomePage;
};

export const test = base.extend<PageFixtures>({

    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        await use(loginPage);
    },

    homePage: async ({ page }, use) => {

        const homePage = new HomePage(page);

        await use(homePage);
    }

});

