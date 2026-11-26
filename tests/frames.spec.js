//when we open a page the different sections are called frames.in dom the tag name will be iframe. Then it will be a frame.
//need to use framelocator to locate a frame
//if we want to locate something inside the frame then we need to use framelocator again and for fetching the text use textContent
import {test,expect} from '@playwright/test'
test('frames in playwright',async({page})=>{
    await page.goto('https://demoqa.com/frames')
    const frame=page.frameLocator('#frame1')
    console.log(await frame.locator('#sampleHeading').textContent())//we are printing the text in the frame in Terminal
    
    
})