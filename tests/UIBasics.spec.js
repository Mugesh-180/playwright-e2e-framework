const { test, expect } = require('@playwright/test');
const { request } = require('node:http');

//browser is nothing but fixures global variable

//test is nothing but annotion like selenium

test('@web Browser context -validations Error Login ', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    const username = page.locator('#username');
    const password = page.locator("[type='password']");
    const signInBtn = page.locator('#signInBtn');
    const cardTitles = page.locator('.card-body a'); 

   // page.on('request', request => console.log('Request:', request.url()));
   // page.on('response', response => console.log('Response:', response.url(), response.body()));

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const actualTitle = await page.title();
    const expectedTitle = "LoginPage Practise | Rahul Shetty Academy";
    console.log("Actual Title: " + actualTitle);
    console.log("Expected Title: " + expectedTitle);

    await expect(page).toHaveTitle(expectedTitle);

    // CSS selector jjd 

    // Test 1: Login with invalid credentials
    await username.fill("rahulshetty");
    await password.fill("learning");
    await signInBtn.click();

    // Wait for error message
    await page.waitForTimeout(2000);
    const errorText = await page.locator("[style*='block']").textContent();
    console.log("Actual error:", errorText);

    // Test 2: Login with valid credentials
    await username.fill("");
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signInBtn.click();

    // Get all product titles
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
      
});

test('@Web UI Controlls ', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const username = page.locator('#username');
    const password = page.locator("[type='password']");
    const signInBtn = page.locator('#signInBtn');
    const dropdown = page.locator("select[class='form-control']");
    const documenLink = page.locator("[href*='https://rahulshettyacademy']");
    
    // Fill username and password
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");

    // Select option from dropdown - use label
    await dropdown.selectOption("Consultant");
    console.log("Selected dropdown value: Consultant");

    // Select radio button
    await page.locator("input[value='user']").click();
    console.log("Selected radio button: user");

    // Check if radio button is checked
    const isRadioChecked = await page.locator("input[value='user']").isChecked();
    console.log("Is radio button checked:", isRadioChecked);

    // Click OK button in alert
    await page.locator("#okayBtn").click();
    console.log("Clicked on OK button in alert");

    // Check terms checkbox
    await page.locator("#terms").click();
    console.log("Terms checkbox checked");

    // Verify document link has correct class
    await expect(documenLink).toHaveAttribute("class", "blinkingText");
    console.log("Document link verified");

});

test('@web Handling Multiple Pages', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='https://rahulshettyacademy']");

    // Listen for new page and click the link simultaneously
    const [newPage] = await Promise.all([
        context.waitForEvent('page'), // Listen for any new pages that opens
        documentLink.click() // Click the link that opens a new page
    ]);

    // Work with the new page
    console.log("New page URL:", newPage.url());

    const Message = await newPage.locator("[class='im-para red']").textContent();
    console.log("Full error message:", Message);

    // Extract only the email address from the message
    // Message format: "Please email us at mentor@rahulshettyacademy.com with below template..."
    const emailMatch = Message.match(/[\w.-]+@[\w.-]+\.\w+/);
    const emailId = emailMatch ? emailMatch[0] : null;
    console.log("Extracted email ID:", emailId);
    await newPage.close();

    await page.locator("#username").fill(emailId);

    console.log("Email ID entered in username field:", await page.locator("#username").inputValue());
});




