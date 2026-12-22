import {test,expect} from '@playwright/test'
import { Loginpage } from '../Pages/loginpage'
import data from '../utils/logincredentials.json' with {type:'json'}//here data is just a variable.we can use other names too.


test.only('user is trying to login with valid credentials',async({page})=>{
    //await page.goto('https://www.saucedemo.com/')
    //await expect(page).toHaveTitle('Swag Labs')
    //const username=page.getByPlaceholder('Username')
    //await username.fill('standard_user')
    //const password=page.getByPlaceholder('Password')
    //await password.fill('secret_sauce')
    //const button=page.locator('#login-button')
    //await button.click()
    //await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    //await expect(page.locator('.inventory_list')).toBeVisible()
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const lp_obj=new Loginpage(page)
    await lp_obj.navigatetoapplication()
    await lp_obj.logindata(usernamevalue,passwordvalue)
    await lp_obj.verfiyinventorypageassertion()

        
})
test('user is trying to login with invalid username',async({page})=>{
    /*await page.goto('https://www.saucedemo.com/')
    const username=page.getByPlaceholder('Username')
    await username.fill('standard_use')
    const password=page.getByPlaceholder('Password')
    await password.fill('secret_sauce')
    await page.locator('#login-button').click()*/
    const usernamevalue=data.validusername
    const passwordvalue=data.invalidpassword
    const lp_obj=new Loginpage(page)
    await lp_obj.navigatetoapplication()
    await lp_obj.logindata(usernamevalue,passwordvalue)
    await lp_obj.wrongcredentialsassertion()
    
    
   
})
test('user is trying to login with invalid password',async({page})=>{
   /* await page.goto('https://www.saucedemo.com/')
    const username=page.getByPlaceholder('Username')
    await username.fill('standard_user')
    const password=page.getByPlaceholder('Password')
    await password.fill('secret')
    await page.locator('#login-button').click()
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service')*/
    const usernamevalue=data.validusername
    const passwordvalue=data.invalidpassword
    const lp_obj=new Loginpage(page)
    await lp_obj.navigatetoapplication()
    await lp_obj.logindata(usernamevalue,passwordvalue)
    await lp_obj.wrongcredentialsassertion()
})

test('user is trying to login with invalid credentials',async({page})=>{
    /*await page.goto('https://www.saucedemo.com/')
    const username=page.getByPlaceholder('Username')
    await username.fill('standard')
    const password=page.getByPlaceholder('Password')
    await password.fill('secret')
    await page.locator('#login-button').click()
    await expect(page.locator('h3[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service')*/
    const usernamevalue=data.Invalidusername
    const passwordvalue=data.invalidpassword
    const lp_obj=new Loginpage(page)
    await lp_obj.navigatetoapplication()
    await lp_obj.logindata(usernamevalue,passwordvalue)
    await lp_obj.wrongcredentialsassertion()

})

/*pom--page object model.There will be 2 files required for doing a spec file. Page file and spec file.
The technique of writing into two files such as page file and spec file is called as POM
POM is a designing technique.POM is used for maintaining and improving the understandbility of code.
Page files---locate web element and perform actions.
spec file--method calling and value inputing...Use the same name as that of the web page..Like for login page..give login.spec
use same name for both page file and spec file. 
Instead of hardcoding we can use excel or jason. We don't prefer excel because it has to be convereted to jason.*/
//allure report--It is a test reporting tool that gives you a detailed and visuality rich report for your playwright execution.
//how many test passed, reason for failure, timing for execution
//allure report generation---First execute the test case
//npx allure generate ./allure-results----cmd for generating allure report
//npx allure open ./allure-report--For opening the report
//npx allure generate ./allure-results--clean
//both screenshot and video capturing possible.
//when a test case is failed then we use screenshot and video capturing.Video capturing is possible throughout the process
//Codegen:-Its an inbuilt tool in playwright, It will record each actions and generate code.
//npx playwright codegen https://www.saucedemo.com/-----Here navigate to the url and click on the maximise button then the screen will spilit into two
