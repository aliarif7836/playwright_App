# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ../Setup/globalSetup.ts >> authenticate
- Location: Setup/globalSetup.ts:7:1

# Error details

```
Error: EMAIL or PASSWORD is missing from .env
```

# Test source

```ts
  1  | import { test as Setup, expect } from "@playwright/test";
  2  | 
  3  | import { storageStatePath } from "../auth/storageState.ts";
  4  | import { LoginModule } from "../Modules/LoginModule.ts";
  5  | import { LoginPage } from "../Pages/LoginPage.ts";
  6  | 
  7  | Setup("authenticate", async ({ page }) => {
  8  | 
  9  |     const EMAIL = process.env.EMAIL;
  10 |     const PASSWORD = process.env.PASSWORD;
  11 | 
  12 |     if (!EMAIL || !PASSWORD) {
> 13 |         throw new Error("EMAIL or PASSWORD is missing from .env");
     |               ^ Error: EMAIL or PASSWORD is missing from .env
  14 |     }
  15 | 
  16 |     const loginModule = new LoginModule(new LoginPage(page));
  17 | 
  18 |     await loginModule.navigate();
  19 |     await loginModule.enterusername(EMAIL);
  20 |     await loginModule.enterpassword(PASSWORD);
  21 | 
  22 |     // Actually perform login
  23 |     await loginModule.clickloginbutton();
  24 | 
  25 |     // Verify login completed successfully
  26 |     await expect(page.locator("a[href='/logout']")).toBeVisible({timeout: 15000});
  27 |     
  28 |     // Save authenticated browser state
  29 |     await page.context().storageState({
  30 |         path: storageStatePath
  31 |     });
  32 | 
  33 |     console.log("Authentication storage state saved successfully.");
  34 | 
  35 |     //console.log("Setup URL:", page.url());
  36 |     //console.log("Saved storage state:", storageStatePath);
  37 |     //console.log("Cookies:", await page.context().cookies());
  38 | 
  39 | });
```