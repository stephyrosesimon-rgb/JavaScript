Feature:inventory page
@inventory
Scenario:Validating inventory item
Given User is on application login page
When User is login with valid "<username>" and "<password>" and click on the login button
Then user should see "<result>"
And Inventory item count should be "<count>"
Examples:
    | username       | password      | result         | count |
    | standard_user  | secret_sauce  | inventory page | 6     |
    |locked_out_user | secret_sauce  | error message  | 0     |
    |problem_user    | secret_sauce  | inventory page | 6     |
    





