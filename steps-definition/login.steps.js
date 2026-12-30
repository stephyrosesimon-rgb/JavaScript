import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import assert from 'assert'

setDefaultTimeout(30000);
let browser, page;

Given("user is on login page", async function () {
    browser=await chromium.launch({headless:false,slowMo:3000})
    page=await browser.newPage()
    await page.goto('https://www.saucedemo.com/')
})
When('user enters valid username and password',async function(){
   // const username=page.getByPlaceholder('Username')
    await username.fill('standard_user')
    const password=page.getByPlaceholder('Password')
    await password.fill('secret_sauce')
})
When('click on login button',async function(){
    const button=page.locator('//input[@type="submit"]')
    await button.click()
})
Then('user should be logged in',async function(){
    assert(await page.url().includes('https://www.saucedemo.com/inventory.html'))
    await page.close()
})

//Login with invalid user credentials
When('user enters invalid username and password',async function(){
     const username=page.getByPlaceholder('Username')
    await username.fill('standard')
    const password=page.getByPlaceholder('Password')
    await password.fill('secret')

})

Then('user gets error message', async function(){
    const error = await page.locator('[data-test="error"]').textContent()
    assert.strictEqual(error,'Epic sadface: Username and password do not match any user in this service')
    await page.close()
})



