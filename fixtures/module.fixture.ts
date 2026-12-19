import { test as base,type PageFixtures } from "./page.fixture.ts";

import { LoginModule } from "../Modules/LoginModule.ts";
import { HomeModule } from "../Modules/HomeModule.ts";
import { HomePage } from "../Pages/HomePage.ts";
export type ModuleFixtures = {
    loginModule: LoginModule;
    homeModule: HomeModule;

};

export const test = base.extend<ModuleFixtures>({


    loginModule: async ({ loginPage }, use) => {

        const loginModule = new LoginModule(loginPage);

        await use(loginModule);
    },

    
    homeModule: async ({ homePage }, use) => {

        const homeModule = new HomeModule(homePage);

        await use(homeModule);
    }
});
export type{PageFixtures};