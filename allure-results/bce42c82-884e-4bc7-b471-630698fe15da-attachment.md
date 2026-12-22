# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Apitesting.spec.js >> post request to create a new user
- Location: tests\Apitesting.spec.js:32:1

# Error details

```
ReferenceError: request is not defined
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
  21 | 
  22 | test('get request to fetch user',async({request})=>{
  23 |     const response=await request.get("https://jsonplaceholder.typicode.com/users/1")//To fetch first user give--- /1
  24 |     expect(response.ok()).toBeTruthy()
  25 |     const result=await response.json()//json()---used to convert api to json
  26 |     console.log(result)
  27 | 
  28 | })
  29 | 
  30 | //Post is used to create new user.
  31 | 
  32 | test('post request to create a new user',async({page})=>{
> 33 |     const response=await request.post("https://jsonplaceholder.typicode.com/users",{
     |                    ^ ReferenceError: request is not defined
  34 |         data:{
  35 |            name:'Jhon',
  36 |            email:'jhon@gmail.com'
  37 |         }
  38 |     })
  39 |     expect(response.status()).toBe(201)
  40 |     const result=await response.json()
  41 |     console.log(result)
  42 | 
  43 | })
```