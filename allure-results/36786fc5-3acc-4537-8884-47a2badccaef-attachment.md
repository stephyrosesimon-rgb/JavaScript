# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Apitesting.spec.js >> post request to create a new user
- Location: tests\Apitesting.spec.js:33:1

# Error details

```
TypeError: _nodeHttp.request.post is not a function
```

# Test source

```ts
  1  | //Supported in playwright
  2  | //request figture is used for api testing
  3  | //we don't external tools like postman
  4  | //Different types of request--get,post,put,patch and delete
  5  | /* Response Codes:
  6  | 200-success or ok
  7  | 201- created
  8  | 204-no content
  9  | 400-bad request(invalid data)
  10 | 401-unauthrized(invalid authentication)
  11 | 403--forbidden(no permission)
  12 | 404-not found
  13 | 500--Internal server error(service side issue)
  14 | 502-Bad gateway(service side issue)
  15 | 503-Service unavailable
  16 | 
  17 | Get Request:-Used for fetching data from an API
  18 | 
  19 | */
  20 | import {test,expect} from '@playwright/test'
  21 | import { request } from 'node:http'
  22 | 
  23 | test('get request to fetch user',async({request})=>{
  24 |     const response=await request.get("https://jsonplaceholder.typicode.com/users/1")//To fetch first user give--- /1
  25 |     expect(response.ok()).toBeTruthy()
  26 |     const result=await response.json()//json()---used to convert api to json
  27 |     console.log(result)
  28 | 
  29 | })
  30 | 
  31 | //Post is used to create new user.
  32 | 
  33 | test('post request to create a new user',async({page})=>{
> 34 |     const response=await request.post("https://jsonplaceholder.typicode.com/users",{
     |                                  ^ TypeError: _nodeHttp.request.post is not a function
  35 |         data:{
  36 |            name:'Jhon',
  37 |            email:'jhon@gmail.com'
  38 |         }
  39 |     })
  40 |     expect(response.status()).toBe(201)
  41 |     const result=await response.json()
  42 |     console.log(result)
  43 | 
  44 | })
```