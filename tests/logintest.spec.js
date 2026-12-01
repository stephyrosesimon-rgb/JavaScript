import {test,expect} from '@playwright/test'
test('user is trying to login with valid credentials',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await expect(page).toHaveTitle('Swag Labs')
    const username=page.getByPlaceholder('Username')
    await username.fill('standard_user')
    const password=page.getByPlaceholder('Password')
    await password.fill('secret_sauce')
    await page.locator('#login-button').click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator('.inventory_list')).toBeVisible()
        
})
test('user is trying to login with invalid username',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    const username=page.getByPlaceholder('Username')
    await username.fill('standard_use')
    const password=page.getByPlaceholder('Password')
    await password.fill('secret_sauce')
    await page.locator('#login-button').click()
    await expect(page.locator('.error-button')).toBeVisible()
    
   
})
test('user is trying to login with invalid password',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    const username=page.getByPlaceholder('Username')
    await username.fill('standard_user')
    const password=page.getByPlaceholder('Password')
    await password.fill('secret')
    await page.locator('#login-button').click()
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service')
})

test.only('user is trying to login with invalid credentials',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    const username=page.getByPlaceholder('Username')
    await username.fill('standard')
    const password=page.getByPlaceholder('Password')
    await password.fill('secret')
    await page.locator('#login-button').click()
    await expect(page.locator('h3[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service')

})
