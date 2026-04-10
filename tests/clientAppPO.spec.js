const { test, expect } = require('@playwright/test');
const {POManager}=require('../pageObjects/POManagers');

//JSON>STRING>JS Objects

const dataSet = JSON.parse(JSON.stringify( require('../Utils/placeOrderTestData.json'))); // require automatically parses json into js object

for (const data of dataSet ){
test(`@Web clent App Login test ${data.productName}`, async ({ page }) => {

    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const dashboardPage = poManager.getDashboardPage();
    const cartPage = poManager.getCartPage();
    const ordersReviewPage = poManager.getOrdersReviewPage();
    const ordersHistoryPage = poManager.getOrdersHistoryPage();

    await loginPage.gotoLoginPage();
    await loginPage.validLogin(data.username, data.password);

    const expectedTitle = "Let's Shop";
    await expect(page).toHaveTitle(expectedTitle);
    await page.locator(".card-body b").first().waitFor();
    await dashboardPage.searchProductAddCart(data.productName);

    await dashboardPage.navigateToCart();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    await ordersReviewPage.searchCountryAndSelect("Ind", "India");
    await ordersReviewPage.VerifyEmailId(data.username);
    const orderID = await ordersReviewPage.SubmitAndGetOrderId();

    console.log("Order ID:", orderID);

    await dashboardPage.navigateToOrders();
    await ordersHistoryPage.searchOrderAndSelect(orderID);
    expect(orderID.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
   
});

//test files will trigger parallel
//individual tests in the file will run sequencelly

}


