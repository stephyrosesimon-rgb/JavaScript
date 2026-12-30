import {Given, Then, When,setDefaultTimeout,Before, After,BeforeAll,AfterAll,BeforeStep,AfterStep, Status} from '@cucumber/cucumber'
import { chromium} from '@playwright/test'
import assert from 'assert'

setDefaultTimeout(30000)
let browser,context,page

BeforeAll(async function(){
    browser=await chromium.launch({headless:false,slowMo:300})
})

AfterAll(async function(){
    if(browser)
    {
       await browser.close()
    }
    
})
Before(async function(){
    context=await browser.newContext()
    page=await context.newPage()
})
After(async function(scenario){
    try
    {
        if(scenario.result.status===Status.FAILED && page)
        {
            const screenshot =await page.screenshot()
            this.attach(screenshot,'image/png')
    
        }
    }
    catch(e)
    {
        console.log(e.message)
    }
    finally
    {
        if(context)
        {
            await context.close()
        }
    }

})
BeforeStep(async function(){
    console.log("steps starting")
})
AfterStep(async function(){
    console.log("steps ending")
})

Given('User is on application login page',async function(){
    await page.goto('https://www.saucedemo.com/',{
        waitUntil:'load',
        timeout:30000
    })
    
})
When('User is login with valid {string} and {string} and click on the login button',async function(username,password){const username1=page.getByPlaceholder('Username')
    await username1.fill(username)
    const password1=page.getByPlaceholder('Password')
    await password1.fill(password)
    const button=page.locator('//input[@type="submit"]')
    await button.click()
})
Then('user should see {string}', async function(result){

   if(result==='inventory page')
   {
    await page.waitForURL('**/inventory.html',{
        timeout:10000
    })
   }
   else if(result==='error message'){
    const error =await page.locator('//h3[@data-test="error"]').textContent()
    assert.ok(error.includes('Epic sadface'))
   }

})
Then('Inventory item count should be {string}',async function(count){
    if(count==='0')
        return
    const items =await page.locator('.inventory_item').count()
    assert.strictEqual(items,Number(count))
})