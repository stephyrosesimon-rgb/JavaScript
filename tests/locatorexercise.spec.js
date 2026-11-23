import {test} from '@playwright/test'
test.only('locator exercise',async ({page})=>{
    await page.goto('https://groceryapp.uniqassosiates.com/admin/login')
    const username=page.getByPlaceholder('Username')
    await username.fill('admin')
    const password=page.getByPlaceholder('Password')
    await password.fill('admin')
    const signin=page.locator('//button[@type="submit"]')
    await signin.click()
})