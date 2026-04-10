const { test, expect } = require('@playwright/test');

test('Ecommerce Playwright test', async ({ page }) => {


    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    const actualTitle = await page.title()
    const expectedTitle = "Let's Shop"
    
    
    await expect(page).toHaveTitle(expectedTitle)
    
    await page.locator('.login-wrapper-footer-text a').click();

    await page.locator('#firstName').fill("MUKESH");

    await page.locator('#lastName').fill("KANNAN");

    await page.locator('#userEmail').fill("kmugesh220@gmail.com");

    await page.locator('#userMobile').fill("8248831642");

    //await page.waitForTimeout(2000);

    // Select occuptions
    await page.locator("select[formcontrolname='occupation']").selectOption("Engineer");

    // Select gender
    await page.locator("[value='Male']").click();

    //password
    await page.locator("#userPassword").fill("Kmugesh180@");

    //confirm pasword
    await page.locator("#confirmPassword").fill("Kmugesh180@");

    //checkbox
    await page.locator("[type='checkbox']").click();

    //Login button

    await page.locator("#login").click();

    await page.waitForTimeout(3000);

    console.log("Registration completed successfully");
     
});

test('Login test', async ({ page }) => {

    //page is nothing but tab in the browser

    //const product=page.locator(".card-body b")

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    const actualTitle = await page.title()
    const expectedTitle = "Let's Shop"  
      
    await expect(page).toHaveTitle(expectedTitle)

    await page.locator('#userEmail').fill("kmugesh220@gmail.com");

    await page.locator('#userPassword').fill("Kmugesh180@");

    const responsePromise = page.waitForResponse(res => 
        res.url().includes('login') && res.request().method() === 'POST'
    );

    await page.locator('#login').click();

    const response = await responsePromise;

// Get response body
    const responseText = await response.text();

    console.log("===== LOGIN API RESPONSE =====");
    try {
        console.log(JSON.parse(responseText));
    } catch(e) {
        console.log("Non-JSON Response (first 100 chars):", responseText.substring(0, 100));
    }

    // await page.waitForTimeout(3000);

    console.log("Logged in  successfully");

   await page.locator(".card-body b").first().waitFor(); // wait for wil work for the one loactors not for all the locators

    const allCardTitles=await page.locator(".card-body b").allTextContents();

    console.log(allCardTitles);

    const products = page.locator(".card-body");

for (let i = 0; i < await products.count(); i++) {

    const productName = await products.nth(i).locator("b").textContent();

   // console.log("Product:", productName);

    if (productName.trim() === "ZARA COAT 3") {

        await products.nth(i)
            .locator("button:has-text('Add To Cart')")
            .click();

        console.log("✓ Added ZARA COAT 3 to cart");
        break;
    }
}

   // Wait for the "Add to Cart" API to fully complete before we click the Cart button!
   // Otherwise, we load the cart before the backend registers the item.
   await page.locator("[routerlink='/dashboard/cart']").waitFor();

   await page.locator("[routerlink='/dashboard/cart']").click();
   await page.locator("div li").nth(0).waitFor();

   const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();

   await page.locator("//button[normalize-space()='Checkout']").click();

   await page.locator("[placeholder*='Select Country']").pressSequentially("Ind");

   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();

   // Wait a bit for dropdown options to fully load
   await page.waitForTimeout(1000);

   const optionCount = await dropdown.locator("button").count();
   console.log("Total dropdown options:", optionCount);

   for(let i = 0; i < optionCount; i++) {

       const text = await dropdown.locator("button").nth(i).textContent();
       console.log("Option:", text);

       if(text.trim() === "India") {

           await dropdown.locator("button").nth(i).click();
           console.log("✓ Selected country: India");
           break;
       }
   }

   await expect(page.locator(".user__name [type='text']").first()).toHaveText("kmugesh220@gmail.com");

   await page.locator(".action__submit").click();

   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

   const orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();

   console.log("Order ID:", orderID);

   await page.locator("button[routerlink*='myorders']").click();
 
   await page.locator("tbody").waitFor();

   const rows=page.locator("tbody tr");

   for(let i=0;i<await rows.count();i++) {

     const rowOrderID=await rows.nth(i).locator("th").textContent();

     if(orderID.includes(rowOrderID)){

        await rows.nth(i).locator("button").first().click();
     }
   }

   const orderDetails=await page.locator("//div[@class='col-text -main']").textContent();
   expect(orderID.includes(orderDetails)).toBeTruthy();
   
});

test('@webtest clent App Login', async ({ page }) => {

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.getByPlaceholder('email@example.com').fill("kmugesh220@gmail.com");

    await page.getByPlaceholder('enter your passsword').fill("Kmugesh180@");

    await page.getByRole('button', {name : 'Login'}).click();
    
    console.log("Logged in  successfully");

    await page.locator(".card-body b").first().waitFor(); // wait for products to load



    // Find the card containing ZARA COAT 3 and click its Add to Cart button
    await page.locator(".card-body").filter({hasText: "ZARA COAT 3"}).getByRole("button", {name: "Add to Cart"}).click();

    console.log("✓ Added ZARA COAT 3 to cart");

    // Navigate to cart - find button named "Cart" inside listitem
    await page.getByRole("listitem").getByRole("button", {name: "Cart"}).click();

    await page.locator("div li").nth(0).waitFor();

   await expect(page.getByText("ZARA COAT 3")).toBeVisible();

   await page.getByRole("button",{name: 'Checkout'}).click();

   await page.getByPlaceholder("Select Country").pressSequentially("Ind");

   await page.getByRole("button",{name: 'India'}).nth(1).click();

   await page.getByText("Place Order ").click();

   await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();

});

