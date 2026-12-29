//BDD-Behaviour driven development
/*-Its a testing approach.To achieve this we use a tool or framework which is called cucumber.
--Componets of Bdd--
1.feature file:-steps for test will be written in this file(using normal english to write in this file).language used here is called gherkin.
complete steps written using gherkin language is called gherkin steps.
extension:-filename.feature
2.Step definsion file:-whatever steps written in feature file it is now written test cases in this file.
extension-filename.steps.js
---Keywords in gherkin language---
1.Feature:-used to define functionality under test
2.Scenario:-used to describe each test case
3.Given:-used to describe preconditions
4.When:-used to define actions
5.Then:-used to define the expected result
6.And:-To give multiple conditions or actions
cmd to run---npx cucumber-js feature/login.feature --require steps-definition/login.steps.js
------Parametrized BDD--------------------
BDD hooks:--It will help us to perform common actions without repeating every step definition
--types of hooks in cucumber
BeforeAll:-executes once before all scenarios
AfterAll:-executes once after all scenarios
Before:-Executes before each scenario
After:- Executes after each scenario
Beforestep:-Execute before every step
Afterstep:-Execute after every step
*/