import {test,expect} from '@playwright/test'
test('calender validation',async({page})=>{
    await page.goto('https://selenium.qabible.in/date-picker.php')
    const enterdate=page.locator('#single-input-field')
    await enterdate.click()
    const targetyear=1997
    await expect(page.locator('.datepicker-dropdown')).toBeVisible()
    const yearselection=page.locator('.datepicker-switch:visible')
    await yearselection.click()
    await yearselection.click()
    let attempt=10
    while(attempt--)
    {
        const decadetext=await yearselection.innerText()
        const startyear=parseInt(decadetext.split('-'[0].trim()))
        if(targetyear>=startyear&&targetyear<=startyear+9)
        {
            break
        }
        const previousbutton=page.locator('.prev:visible')
        await previousbutton.click()
    }
    await page.locator('.year:visible').filter({hasText:'1997'}).click()
    await page.locator('.month:visible').filter({hasText:'Jul'}).click()
    await page.locator('.day:not(.old):not(.new)',{hasText:/^15$/}).click()
    await page.locator('#button-one').click()
})