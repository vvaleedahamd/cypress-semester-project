# Cypress E2E Testing Assignment

This project contains Cypress End-to-End tests for [SauceDemo](https://www.saucedemo.com).

## Folder Structure

```text
cypress-project/
├── cypress/
│   ├── e2e/
│   │   ├── task1/
│   │   │   ├── form.cy.js
│   │   │   ├── login.cy.js
│   │   │   └── navigation.cy.js
│   │   └── task2/
│   │       └── assertions_aliases_custom.cy.js
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

## What Is Covered

Task 1 files are in `cypress/e2e/task1/` and cover valid login, invalid login, empty login validation, navigation, page sequence checking, and checkout form submission.

Task 2 files are in `cypress/e2e/task2/` and cover visible/text/attribute assertions, a negative assertion, aliases, a custom `cy.login()` command, a `beforeEach()` hook, and a screenshot command.

## How to Run

Install dependencies:

```bash
npm install
```

Run all tests:

```bash
npm test
```

Open Cypress in browser mode:

```bash
npm run cypress:open
```

Run Task 1 only:

```bash
npx cypress run --spec "cypress/e2e/task1/*.cy.js"
```

Run Task 2 only:

```bash
npx cypress run --spec "cypress/e2e/task2/*.cy.js"
```

## Reflection Paragraph

Task 2 reflection paragraph: One difficulty was choosing stable selectors that would not break easily. I solved this by using SauceDemo's `data-test` attributes because they are designed for testing and are more reliable than styling classes. Another challenge was avoiding repeated login steps across multiple tests. I solved this by creating a reusable `cy.login()` command in `cypress/support/commands.js`. This made the tests shorter, easier to read, and easier to maintain.
