/*we can use idex, attribute value and text to select value from dropdown
always first check for tagname, if it is select tag then we can use selectOption().Index always starts from 0.
if the tag name is div or something else then create web element and use click fun */


import {test} from '@playwright/test'
test('handling dropdown in playwright',async ({page})=>{
    await page.goto('https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const javaone=page.locator('#dropdowm-menu-1')
    await javaone.selectOption({index:2})//index using dropdownselection
    await javaone.selectOption({value:'sql'})//using attribute value for dropselection
    await javaone.selectOption({label:'C#'})//using text for dropselection,use label keyword there is no text keyword in this function
})

//check box---We can select multiple options at a time
//we need to create web element for the particular action to perform
//check() and click()---for selection
//for removing a selection----uncheck(),click()
test('test in checkbox',async ({page})=>{
    await page.goto('https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const checkbox=page.locator('//input[@value="option-1"]')
    //await checkbox.check()
    await checkbox.click()
    await checkbox.uncheck()
})
//Radio button--we can select the option one at a time
test.only('Test Radio button',async({page})=>{
    await page.goto('https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const radiobutton= page.locator('//input[@value="yellow"]')
    await radiobutton.click()
})