import { test, expect } from '@playwright/test'
test('File Upload',async({page})=>{
    await page.goto('https://demo.guru99.com/test/upload/')
    const choosefile=page.locator('#uploadfile_0')
    await choosefile.setInputFiles('C:/Users/steph/Desktop/JavaScript/utils/demo.pdf')
    const checkbox=page.locator('#terms')
    await checkbox.click()
    const submitfile=page.locator('#submitbutton')
    await submitfile.click()


})