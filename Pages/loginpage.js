//going to perform actions and locate web element
//const objname=new classname()...Here classname() is the constructor invocation.
import {expect} from '@playwright/test' 
export class Loginpage{
    constructor(page){
        this.page=page//this keyword will point to current class object
        this.username=page.getByPlaceholder('Username')
        this.password=page.getByPlaceholder('Password')
        this.button=page.locator('#login-button')
    }
    async navigatetoapplication(){
        await this.page.goto('https://www.saucedemo.com/')
    }
    async logindata(usernamevalue,passwordvalue){
        await this.username.fill(usernamevalue)
        await this.password.fill(passwordvalue)
        await this.button.click()
    }
    async verfiyinventorypageassertion(){
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html')
    }
    async wrongcredentialsassertion(){
        await expect(this.page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service')
    }
}