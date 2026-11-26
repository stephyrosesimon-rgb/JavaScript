//Hpw to automate mouse actions
import {test,expect} from '@playwright/test'
test('mouseover in playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/')
    const mouseover=page.locator('#others')
    await mouseover.hover()
})
test('right click',async({page})=>{
    await page.goto('https://selenium.qabible.in/')
    const mouseover=page.locator('#others')
    await mouseover.click({button:'right'})

})
test('Double Click',async({page})=>{
    await page.goto('https://selenium.qabible.in/')
    const mouseover=page.locator('#others')
    await mouseover.dblclick()
})

test.only('Dragg and Drop',async({page})=>{
    await page.goto('https://selenium.qabible.in/drag-drop.php')
    const drag=page.locator('//span[text()="Draggable n°1"]')
    const drop=page.locator('#mydropzone')
    await drag.dragTo(drop)

})


