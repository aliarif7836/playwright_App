import { test as Setup, expect } from "@playwright/test";

import { storageStatePath } from "../auth/storageState.ts";
import { LoginModule } from "../Modules/LoginModule.ts";
import { LoginPage } from "../Pages/LoginPage.ts";

Setup("authenticate", async ({ page }) => {

    const EMAIL = process.env.EMAIL;
    const PASSWORD = process.env.PASSWORD;

    if (!EMAIL || !PASSWORD) {
        throw new Error("EMAIL or PASSWORD is missing from .env");
    }

    const loginModule = new LoginModule(new LoginPage(page));

    await loginModule.navigate();
    await loginModule.enterusername(EMAIL);
    await loginModule.enterpassword(PASSWORD);

    // Actually perform login
    await loginModule.clickloginbutton();

    // Verify login completed successfully
    await expect(page.locator("a[href='/logout']")).toBeVisible({timeout: 15000});
    
    // Save authenticated browser state
    await page.context().storageState({
        path: storageStatePath
    });

    console.log("Authentication storage state saved successfully.");

    //console.log("Setup URL:", page.url());
    //console.log("Saved storage state:", storageStatePath);
    //console.log("Cookies:", await page.context().cookies());

});