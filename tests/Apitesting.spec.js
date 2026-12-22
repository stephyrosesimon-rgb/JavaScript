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