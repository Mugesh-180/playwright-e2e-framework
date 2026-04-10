const { test, expect } = require('@playwright/test');

test('Playwright special Locators', async ({ page }) => {

     await page.goto("https://rahulshettyacademy.com/angularpractice/");

     await page.getByLabel("Check me out if you Love IceCreams!").check();

     await page.getByLabel("Employed").check();

     await page.getByPlaceholder("Password").fill("Kmugesh180@");

     await page.getByLabel("Gender").selectOption("Female");

     await page.getByRole("button",{name: 'submit'}).click();

     await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

     await page.getByRole("link",{name: 'Shop'}).click();

     await page.locator("app-card").filter({hasText: "Nokia Edge"}).getByRole("button").click();

     console.log("✓ Successfully clicked 'Add' button for Nokia Edge");
});