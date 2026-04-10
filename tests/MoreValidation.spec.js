const {test, expect}= require('@playwright/test');


//test.describe.configure({mode : 'parallel'});
test.describe.configure({mode : 'serial'});
test('@web Popup validation', async ({page})=>{
 await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
//  await page.goto("https://google.com");
//  await page.goBack();
//  await page.goForward();

await expect(page.locator("#displayed-text")).toBeVisible();

await page.locator("#hide-textbox").click();

await expect(page.locator("#displayed-text")).toBeHidden();

//await page.pause();

page.on('dialog', dialog => dialog.accept());

await page.locator("#confirmbtn").click();

await page.locator("#mousehover").hover();

const framePage=page.frameLocator("#courses-iframe");

framePage.locator("li a[href*='lifetime-access']:visible").click();

const courseTitle=await framePage.locator(".text h2").textContent();

console.log(courseTitle.split(" ")[1].trim());


})

test('Screenshot & Visual validation', async ({page})=>{
 await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

await expect(page.locator("#displayed-text")).toBeVisible();

await page.locator("#displayed-text").screenshot({path:"PartialScreenshot.png"});

await page.locator("#hide-textbox").click();

await page.screenshot({path:"Screenshot.png"});

await expect(page.locator("#displayed-text")).toBeHidden();

});


test.skip('Visual validation for Google', async ({page})=>{

await page.goto("https://google.com/");
expect(await page.screenshot()).toMatchSnapshot('landing.png')

});