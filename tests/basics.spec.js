import {test} from '@playwright/test'//test runner and it is mandatory
test ('browser launch in playwright',async({browser})=>{
    const context=await browser.newContext()//to launch browser
    const page=await context.newPage()// to creat a page
    await page.goto('https:/selenium.qabible.in/')
})//fixture means predefined--browser is a fixture.
//context another fixture used to create incognito mode
//page fixture is used to handle single browser tab.
//Request fixture used to handle APIs
test.only('browser launching using modern way',async({page})=>{  //.only will execute only the required code.
    await page.goto('https:/selenium.qabible.in/')


})

// To execute----npx playwright test tests/basics.spec.js--headless execution
//For headed execution------- npx playwright test tests/basics.spec.js --headed-- Then browser will open---Otherwise need to update config file
