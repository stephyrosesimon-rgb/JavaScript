//Supported in playwright
//request figture is used for api testing
//we don't external tools like postman
//Different types of request--get,post,put,patch and delete
/* Response Codes:
200-success or ok
201- created
204-no content
400-bad request(invalid data)
401-unauthrized(invalid authentication)
403--forbidden(no permission)
404-not found
500--Internal server error(service side issue)
502-Bad gateway(service side issue)
503-Service unavailable

Get Request:-Used for fetching data from an API

*/
import {test,expect} from '@playwright/test'

test('get request to fetch user',async({request})=>{
    const response=await request.get("https://jsonplaceholder.typicode.com/users/1")//To fetch first user give--- /1
    expect(response.ok()).toBeTruthy()
    const result=await response.json()//json()---used to convert api to json
    console.log(result)

})

//Post is used to create new user.

test('post request to create a new user',async({request})=>{
    const response=await request.post("https://jsonplaceholder.typicode.com/users",{
        data:{
           name:'Jhon',
           email:'jhon@gmail.com'
        }
    })
    expect(response.status()).toBe(201)
    const result=await response.json()
    console.log(result)

})

//Patch:-Used to update particular data of the user
test('patch request to update particular data of a user',async({request})=>{
    const response=await request.patch("https://jsonplaceholder.typicode.com/users/1",{
        data:{
            email:'abcd@gmail.com'
        }
    })
    expect(response.status()).toBe(200)
    const result=await response.json()
    console.log(result)
})

//put:-used to update entire data of the user
test('put request to update the entire data of the user',async({request})=>{
    const response= await request.put("https://jsonplaceholder.typicode.com/users/1",{
        data:{
            name:'Jackson Kevin',
            username:'jsk',
            email:'jackson@gmail.com'
        }
    })
    expect(response.status()).toBe(200)
    const result= await response.json()
    console.log(result)
})

//delete:used to delete an user
test('delete request to delete an user',async({request})=>{
    const response=await request.delete('https://jsonplaceholder.typicode.com/users/1')
    expect(response.status()).toBe(200)
})
//sometimes we will get 204 respponse code...In case of error with 200 then use 204
//retry---Sometimes test case pass or fail,such test case are called flaky test case. The mechanism provided for the re-execution of flaky test case is called retry.
//updated config file with retries 2:---If a test case is failed then it will automatically retries for 2
//traces:-By using traces we can understand execution flow
//-Helps to visualize debugging
//cmd used:-npx playwright show-trace test-results/excelreadlogin-excel-read-using-playwright-chromium/trace.zip
//All these exercises are done based on excelreadlogin.spec.js
//Mobile viewports:-How the test case is going to execute in mobile phone
//All these are done by updating the playwright config file.
//workers:-used for parallel testing.Parallel testing:- at a time execution of two or more test cases.
// logintest.spec.js is used for execution here.//This is also updated in config file