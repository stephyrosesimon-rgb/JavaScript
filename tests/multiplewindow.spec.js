import {test,expect} from '@playwright/test'
test('multiple window in playwright',async({page,context})=>{
    await page.goto('https://demo.guru99.com/popup.php')
    const newwindow=context.waitForEvent('page')//playwright will start to wait for new window
    const clickhere= page.locator('//a[text()="Click Here"]')
    await clickhere.click()
    const popup= await newwindow
    await popup.waitForLoadState()//waiting for the new window
    const emailid=popup.locator('//input[@name="emailid"]')
    await emailid.fill('abc@gmail.com')
    const submit=popup.locator('//input[@value="Submit"]')
    await submit.click()


})