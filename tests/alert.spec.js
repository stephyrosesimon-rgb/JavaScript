//dialog is the keyword used for handling the dialogbox .Its then stored to a variable 'dilbox'
import {test,expect} from '@playwright/test'
test('handling simple alert',async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog',async dilbox=>{
        expect(dilbox.message()).toBe('I am a Javascript alert box!')//assertion for making sure the dialogue box is appeared
        await dilbox.accept()//ok-accept,cancel--dismiss
       
    })
     await page.locator('//button[@onclick="jsAlert()"]').click()
})

test('handling confirming alert',async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog',async confirmalert=>{
        expect(confirmalert.message()).toBe('Press a button!')
        await confirmalert.dismiss()
        
    })

 await page.locator('//button[@onclick="jsConfirm()"]').click()
})

test.only('handling prompt alert', async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog', async promptalert=>{
        expect(promptalert.message()).toBe('Please enter your name')
        await promptalert.accept('Stephy')
        
    })
    await page.locator('//button[@onclick="jsPrompt()"]').click()
})



