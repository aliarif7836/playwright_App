
//import { test, expect } from "@playwright/test";
//import { HomePage } from "../Pages/HomePage";
//import { LoginModule } from '../Modules/LoginModule.ts';
//import { HomeModule } from '../Modules/HomeModule.ts';
import { test, expect } from "../fixtures/index.ts";
import { LoginPage } from "../Pages/LoginPage.ts";






/*

// using fixture

const EMAIL = process.env.EMAIL!;
const PASSWORD = process.env.PASSWORD!;

test.describe("Logged in to go -> HomePage", () => {

    test.beforeEach(async ({ loginModule}) => {

    
        await loginModule.navigate();
        await loginModule.enterusername(EMAIL);
        await loginModule.enterpassword(PASSWORD);
        await loginModule.clickloginbutton();

    });


    test("Verify login functionality", async ({ homeModule }) => {

        const logoutText = await homeModule.getLogoutText();

        expect(logoutText?.trim()).toBe("Logout");

    });

});



/*

// using modules

test.beforeEach(async ({ page }) => {

    const loginModule = new LoginModule(page);

    await page.goto('/login');

    await loginModule.login(
        process.env.EMAIL!,
        process.env.PASSWORD!
    );

});

test("Verify login functionality", async ({ page }) => {

    const homeModule = new HomeModule(page);

    const logoutText = await homeModule.getLogoutText();

    expect(logoutText?.trim()).toBe("Logout");

});

*/


// Using page object model 

/*const EMAIL= process.env.EMAIL!;
const PASSWORD= process.env.PASSWORD!;

test.describe("Logged in to go -> HomePage", () => {

    test.beforeEach(async ({ page }) => {

        const loginpage = new LoginPage(page);                                                  

        await loginpage.navigate();
        await loginpage.enterusername(EMAIL);
        await loginpage.enterpassword(PASSWORD);
        await loginpage.clickloginbutton();

    });

    test("Verify login functionality", async ({ page }) => {

    const homepage = new HomePage(page);

    const logoutText = await homepage.getLogoutText();

    expect(logoutText?.trim()).toBe("Logout");

});

}); */
