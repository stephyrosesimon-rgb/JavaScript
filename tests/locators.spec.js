//Locating-Its a technique to identify a particular element in a page.Locators are used for this.
/*There are 8 locators in playwright.One is general locator and rest of the 7 are special locator.
general locators again contains 2 other locators-(css,xpath)
css---ID, Class, atribute.
xpath---relative expath and absolute expath
dom---document oblect model...Right click on the page to automate-->Inspect
Need to do above step for every automation
tag name--After element selection in dom it will highlight, the first part is tagname.eg:div,label
= means atribute and atribute values left side---atribute and right side atribute value
text:will be in between the tag name and color will be black and white
general syntax for a locator----const eleementname=page.locator('locator value')
syntax for creating web element using ID locator=const eleementname=page.locator('#locator value')
syntax for creating web element using Class locator=elementname=page.locator('.classvalue')
syntax for attribute locator-----const elementname=page.locator('tagname[attribute="attribute value"]')
search in dom and find(ctrl+F) attribute.check is it 1 of 1.

*/
import {test} from '@playwright/test'
test('css general locators in playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const inputfield=page.locator('#single-input-field')//This is ID lcator
    const showmessage=page.locator('#button-one')
    const inputfield1=page.locator('.form-control')//This is Class locator
    const showmessage1=page.locator('.btn btn-primary') 
    const textfield=page.locator('input[id="single-input-field"]')//This is attribute locator
    const showmessage2=page.locator('button[id="button-one"]')

})
// To add value to an input field,we can 2 functions-- type()and fill()
// type()---It will add on the new value to the exisiting value.
// fill()---It will remove the already existing value and add the new value.
test.only('Actions in playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const inputfield=page.locator('#single-input-field')//creating the web element
    await inputfield.type("Hello")
    await inputfield.type(" Stephy")

})
