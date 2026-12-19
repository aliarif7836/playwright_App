import { test, expect } from "../fixtures/index.ts";

test.describe("Authenticated Home Page Tests", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("/");
    });

    test("Verify logout link visibility", async ({ homeModule }) => {
        const logoutText = await homeModule.getLogoutText();

        expect(logoutText?.trim()).toBe("Logout");
    });

    test("View product details", async ({ homeModule }) => {
        await homeModule.getproductdetails();

        console.log("Clicked on product details button");
    });

});