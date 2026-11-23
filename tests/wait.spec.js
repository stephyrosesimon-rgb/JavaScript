/*
wait:In playwright by default 2 or 3 sec time is already there for running a test case. In case the execution 
is not completed within the default time frame playwright will raise an exception and inorder to handle that exception we use
wait for providing addition time for the execution.

*/

import {test} from '@playwright/test'
test('wait in playwright',async ({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    await page.waitForLoadState('networkidle')//Playwright will wait for idle state
    const inputfield=page.locator('#single-input-field')
    await inputfield.fill("Hello Playwright")
    const showmessage=page.locator('#button-one')
    await showmessage.click()
})

