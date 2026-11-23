/* -Assertion a double validation.For Confirming no other errors in test
   -The keyword used for assertion is expect
   -assertion is manadatory in every test
   Predefined assertion:
   1.tohaveurl-when we are navigating a homepage this will check whether it is same with the already provided url and the tohaveurl
   2.tohavetitle-page related assertion use these two
   3.locater element related assertion-tobeattached,tobechecked,tobedisabled,tobeenabled,tobevisible,tocontaintext,tohavecount,tohavetext,tohavevalue 
   -Generic Assertions:tobetruthy,tobefalsy,tobegreaterthan,tohavelength
   *************Visual testing**************
   Kind of testing which make sure the loaded page is displayed correctly in each loading.
   Two types:
   1.static visual testing 
   2.dynamic visual testing
   dynamic web page:- The web page with sliders and banners.There will be moving content
   static web page: The web page will be static there won't be anything moving
   baseline screenshot is called the first taken screenshot,updatescreenshot is the cmd is used for taking basline screenshot
   threshold:The max allowed difference between basline screenshort and second screenshort. If it is above 20% then the test will fail and if it is below 20% it will pass
        and 0.2 is in pixel
*/
import {test,expect} from '@playwright/test'
test('visual testing in static web page', async ({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.waitForLoadState('networkidle')//giving time for loading the page completly and to an idle state
    await expect(page).toHaveScreenshot('sourcedemo.png',{
        threshold:0.2
    })

})