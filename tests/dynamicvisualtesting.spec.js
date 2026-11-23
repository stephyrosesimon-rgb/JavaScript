
//We need to hide the moving sliders and banners while testing dynamic web page.Otherwise we will get errors while testing
//if class name in dome is separated between space then it will be two class.
//difference can allow in 3 ways, 1.Threshold--- checking pixel+Color difference 2.maxdiffpixels--Checking the intotal pixel difference of the page 3.maxdiffpixelratio--It represents image pixel ratio
//mostly threshold is used
import {test,expect} from '@playwright/test'
test('dynamic visual testing',async({page})=>{
    await page.goto('https://selenium.qabible.in/index.php')
    await page.waitForLoadState('networkidle')
    await page.locator('.carousel').evaluate((element)=>{
        element.style.display='none'
    })
    await expect(page).toHaveScreenshot('sourcedemo.png',{
        threshold:0.2
    })
    

})