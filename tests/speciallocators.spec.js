/*
1.getByRole()
2.getByText()
3.getByLabel
4.getByPlaceholder
5.getByTextid()
6.getByAlttest()
7.getByTitle
usaually we use the first 4 locators
Two types of application:
1.Native HTML application 
2.ARI application---Accessible Rich Internet
eg for ARI HTML code:<div role="button" aria-label "login">Login<div>
click on dom---then crtl+F-- search for ARI --- 0 of 0--its not ARI

1.getByRole: Its a special role in playwright used to locate an element based on accessible role and optionally its accessible name.
syntax:page.getByRole('role')
page.getByRole('role',{name:""})
2.getByText():It is a special locator in playwright used to locate an element based on the text visible on the webpage
3.getByLabel:Used to locate form elements checkbox, radio button etc...using their accessible label 
4.getByplaceholder:used to locate an input element using placeholder attribute
*/ 
import { test } from '@playwright/test'

test('getByRole', async ({ page }) => {
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const inputfield=page.getByRole('textbox',{name:"Message"})//placeholder role is used here we can use ID role too or any other which makes specific
    await inputfield.fill("Hi")
    const showmessage=page.getByRole('button',{name:"Show Message"})
    await showmessage.click()   
})

test('getByText',async ({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const inputfield=page.getByRole('textbox',{name:"Message"})
    await inputfield.fill("Hello")//we can't use getByText because there is no vissible text
    const showmessage=page.getByText('Show Message')
    await showmessage.click()
})

test('getByLabel', async ({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const Entermessage=page.getByLabel('Enter Message')//The text corresponds to the label
})

test.only('getByplaceholder',async ({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const inputmessage=page.getByPlaceholder('Message')
    await inputmessage.fill("Bye")
    const showmessage=page.getByText('Show Message')//Because there is no placceholder
    await showmessage.click()

})