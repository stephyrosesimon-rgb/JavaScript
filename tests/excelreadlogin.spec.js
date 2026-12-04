import {test,expect} from '@playwright/test'
import {getdata} from '../utils/excelread'

test('excel read using playwright',async({page})=>{
      await page.goto('https://www.saucedemo.com/')
      const usernameValue=getdata(1,1)
      const passwordvalue=getdata(1,2)
      const username=page.getByPlaceholder('Username')
      await username.fill(usernameValue)
      const password=page.getByPlaceholder('Password')
      await password.fill(passwordvalue)
      const button=page.locator('#login-button')
      await button.click()
})
