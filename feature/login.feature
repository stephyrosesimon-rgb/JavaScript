@login
Feature:login functionality
@valid
Scenario:login with valid credentials
Given user is on login page
When user enters valid username and password
And click on login button
Then user should be logged in

Scenario:Login with Invalid Credentials
Given user is on login page
When user enters invalid username and password
And click on login button
Then user gets error message