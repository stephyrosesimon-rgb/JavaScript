
## Overview

This repository demonstrates my hands-on practice with JavaScript, TypeScript fundamentals, and web test automation using Playwright. It includes programming exercises, object-oriented programming concepts, and automated browser tests for common application workflows.

With a background in embedded software development and AI evaluation, I am expanding my expertise into software quality assurance and automation testing, with a focus on reliable, maintainable test scripts.

The repository combines JavaScript learning exercises with practical QA automation, including Excel-based data-driven testing, Allure reporting, and continuous integration. My next major milestone is a structured end-to-end automation project using the Page Object Model (POM).

## Technologies and Tools

- JavaScript (ES6+)
- TypeScript fundamentals
- Playwright Test
- Node.js and npm
- Visual Studio Code
- Git and GitHub
- GitHub Actions (CI/CD)
- Excel-based test data
- Allure Report and Playwright HTML Report
- Page Object Model (POM)

## JavaScript Concepts Covered

| Category | Topics |
| --- | --- |
| Fundamentals | Variables, constants, operators, arrays and conditional statements |
| Control flow | Loops and iteration |
| Functions | Regular functions, arrow functions and callbacks |
| Scope | Scope chain, hoisting, closures and `this` keyword |
| Object-oriented programming | Classes, inheritance, encapsulation, abstraction and polymorphism |
| Asynchronous programming | Promises and callbacks |
| Error handling | Exceptions, custom errors and debugging |
| Code organization | Modules and reusable functions |
| TypeScript | Basic types and functions |

## Playwright Automation

My automation practice focuses on the following scenarios:

- Positive and negative login testing
- Element identification using CSS, XPath and built-in Playwright locators
- Assertions for text, visibility, page titles and URLs
- Handling JavaScript alerts, confirmations and prompts
- Handling multiple browser windows and pop-ups
- Date picker and calendar interactions
- End-to-end e-commerce workflows, including shopping cart validation
- Page Object Model (POM) and reusable test components
- Data-driven login testing using Excel test data (practice in progress)
- Test execution, debugging and HTML reporting
- Allure report generation
- Automated test execution through GitHub Actions

## Featured Project: POM-Based Test Automation Framework

**Status: In progress — starting December 2026.**

The main project will focus on building a reusable, maintainable Playwright automation framework using JavaScript and the Page Object Model. The aim is to separate page locators and actions from test scenarios, minimize duplication, and support scalable regression testing.

### Project Objectives

- Create reusable page objects and methods for common application workflows.
- Design positive, negative, smoke and regression test scenarios.
- Separate test data from test logic using external data sources.
- Configure browser execution, assertions and failure diagnostics.
- Integrate Playwright HTML and Allure reports.
- Execute automated tests through GitHub Actions.
- Document test scenarios, framework structure and execution instructions.

### Proposed Framework Structure

```text
POM-Project/
├── pages/                  # Page objects and reusable page actions
├── tests/                  # Test specifications
├── test-data/              # External test data
├── utils/                  # Shared helper functions
├── .github/workflows/      # CI workflow
├── playwright.config.js    # Browser, test and reporter settings
├── package.json            # Dependencies and scripts
└── README.md               # Project documentation
```

*This is the planned structure, not a claim that all components have been implemented. The project structure and scenarios will be refined as development progresses.*

## Repository Structure

```text
JavaScript/
├── .github/
│   └── workflows/            # GitHub Actions workflows
├── tests/                    # Playwright test scripts
├── Abstraction.js            # OOP concepts
├── Inheritance.js
├── Encapsulation.js
├── Polymorphism.js
├── Promise.js                # Asynchronous programming
├── array.js                  # JavaScript fundamentals
├── function.js
├── closure.js
├── basicstypescripts.ts      # TypeScript fundamentals
├── typescriptfunction.ts
├── package.json              # Project dependencies
├── package-lock.json
├── playwright.config.js      # Playwright configuration
└── README.md
```

*Selected files are shown; the repository contains additional exercises.*

## Getting Started

### Prerequisites

- A Node.js LTS release supported by the installed Playwright version
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/stephyrosesimon-rgb/JavaScript.git
cd JavaScript
```

Install dependencies and Playwright browsers:

```bash
npm ci
npx playwright install
```

### Run a JavaScript Exercise

```bash
node array.js
```

### Run Playwright Tests

Run all configured tests:

```bash
npx playwright test
```

Run tests with the browser visible:

```bash
npx playwright test --headed
```

Run tests in interactive UI mode:

```bash
npx playwright test --ui
```

Generate and open an HTML test report:

```bash
npx playwright test --reporter=html
npx playwright show-report
```

## Test Reporting

### Allure Report

For test runs configured with the Allure reporter, generate and open the report using:

```bash
npx allure generate ./allure-results --clean
npx allure open ./allure-report
```

The Allure reporter and compatible Allure CLI must be installed and configured before running these commands. The `--clean` option replaces a previously generated report.

## Continuous Integration

GitHub Actions workflows are included to support automated test execution in a CI environment. The workflow supports automated browser installation, dependency installation, test execution and report artifacts as configured. Workflow runs and their results can be viewed in the repository's [Actions tab](https://github.com/stephyrosesimon-rgb/JavaScript/actions).

## Practice Websites

- [Sauce Demo](https://www.saucedemo.com/) — login and e-commerce workflows
- [QA Bible](https://selenium.qabible.in/) — browser interactions and UI automation
- [Guru99 Demo](https://demo.guru99.com/) — browser window handling

These public demo websites are used for learning and testing practice.

## Project Status

This repository is actively evolving as part of my practical software testing and automation training.

| Area | Status |
| --- | --- |
| JavaScript and TypeScript fundamentals | Practiced |
| Playwright UI automation | Practiced |
| Page Object Model basics | Practiced |
| Excel-based data-driven testing | In progress |
| Allure reporting | Practiced |
| GitHub Actions | In use |
| Main POM automation framework | In progress |
| API testing and expanded regression coverage | Planned |

## Author

**Stephy Rose Simon**  
Embedded Software Development | AI Evaluation | QA Automation  
[GitHub Profile](https://github.com/stephyrosesimon-rgb)
