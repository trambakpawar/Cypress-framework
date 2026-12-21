
# Cypress TypeScript Enterprise Automation Framework

A reusable, scalable, and maintainable Cypress automation framework built with TypeScript. Designed to help automation testers quickly set up UI and API automation for any web application across multiple environments.

**Clone. Configure. Automate. Execute.**

---

## 1. Framework Overview

This framework provides a ready-to-use automation architecture with:

- Cypress with TypeScript.
- Page Object Model (POM).
- Four-environment support (DEV, QA, SIT, UAT).
- Centralized environment configuration.
- Reusable custom Cypress commands.
- API automation support.
- Test data management.
- Authentication and session management.
- Allure test reporting.
- Screenshot and video capture.
- CI/CD integration.
- Coding standards and reusable utilities.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Cypress | UI and API automation |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| npm | Package management |
| Allure | Test reporting |
| Faker.js | Dynamic test data |
| ESLint | Code quality |
| Prettier | Code formatting |
| GitHub Actions | CI/CD |

## 3. Project Structure

```text
cypress-typescript-enterprise/
│
├── cypress/
│   ├── e2e/
│   │   ├── ui/
│   │   │   ├── login.cy.ts
│   │   │   └── dashboard.cy.ts
│   │   │
│   │   ├── api/
│   │   │   └── users-api.cy.ts
│   │   │
│   │   └── smoke/
│   │       └── application-smoke.cy.ts
│   │
│   ├── pages/
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   └── DashboardPage.ts
│   │
│   ├── fixtures/
│   │   └── testdata.json
│   │
│   ├── support/
│   │   ├── commands/
│   │   ├── utilities/
│   │   ├── assertions/
│   │   ├── types/
│   │   ├── commands.ts
│   │   └── e2e.ts
│   │
│   └── downloads/
│
├── config/
│   ├── environments/
│   │   ├── dev.json
│   │   ├── qa.json
│   │   ├── sit.json
│   │   └── uat.json
│   │
│   ├── env.config.ts
│   ├── app.config.ts
│   └── selectors.config.ts
│
├── docs/
│   ├── installation.md
│   ├── framework-architecture.md
│   ├── writing-tests.md
│   ├── reporting.md
│   ├── ci-cd.md
│   └── troubleshooting.md
│
├── reports/
│
├── .github/
│   └── workflows/
│       └── cypress.yml
│
├── .env.example
├── .gitignore
├── .prettierrc
├── eslint.config.js
├── cypress.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## 4. Prerequisites

Install the following before using the framework:

- Node.js (supported LTS version).
- npm.
- Git.
- Visual Studio Code (recommended).
- Chrome, Edge or Firefox.

Verify installations:

```bash
node --version
npm --version
git --version
```

## 5. Clone the Repository

Clone the framework repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate to the project directory:

```bash
cd cypress-typescript-enterprise
```

## 6. Install Dependencies

Install all project dependencies:

```bash
npm install
```

This will install Cypress, TypeScript and other dependencies defined in `package.json`.

## 7. Configure Application Environments

The framework supports four environments:

| Environment | Configuration File |
|---|---|
| DEV | `config/environments/dev.json` |
| QA | `config/environments/qa.json` |
| SIT | `config/environments/sit.json` |
| UAT | `config/environments/uat.json` |

Update the respective configuration files with your application URLs.

### Example: QA Environment

File: `config/environments/qa.json`

```json
{
  "environment": "QA",
  "baseUrl": "https://qa.example.com",
  "apiUrl": "https://qa-api.example.com"
}
```

Replace the sample URLs with your application's actual URLs.

Repeat this configuration for DEV, SIT and UAT.

## 8. Configure Application Credentials

Create a local `.env` file using `.env.example` as a reference.

### Example: .env

```dotenv
# DEV Credentials
DEV_USERNAME=
DEV_PASSWORD=

# QA Credentials
QA_USERNAME=
QA_PASSWORD=

# SIT Credentials
SIT_USERNAME=
SIT_PASSWORD=

# UAT Credentials
UAT_USERNAME=
UAT_PASSWORD=
```

Add the appropriate credentials for each environment.

**Security Guidelines:**

- Never hardcode credentials in test scripts.
- Never commit the `.env` file to GitHub.
- Add `.env` to `.gitignore`.
- Use CI/CD secret variables for pipeline execution.
- Avoid exposing credentials in logs or screenshots.

## 9. Configure Application Locators

Update the application-specific element locators in:

`config/selectors.config.ts`

Example:

```typescript
export const selectors = {
  login: {
    username: '[data-testid="username"]',
    password: '[data-testid="password"]',
    loginButton: '[data-testid="login-button"]',
    errorMessage: '[data-testid="error-message"]'
  },

  dashboard: {
    title: '[data-testid="dashboard-title"]',
    profile: '[data-testid="profile-menu"]'
  }
};
```

Replace the example selectors with the locators available in your application.

Centralizing selectors makes maintenance easier when application UI elements change.

## 10. Execute Automation Tests

### Open Cypress Test Runner

```bash
npm run cy:open
```

### Execute all tests in headless mode

```bash
npm run cy:run
```

### Execute tests against specific environments

| Environment | Command |
|---|---|
| DEV | `npm run cy:dev` |
| QA | `npm run cy:qa` |
| SIT | `npm run cy:sit` |
| UAT | `npm run cy:uat` |

### Execute in interactive mode for a specific environment

```bash
npm run cy:dev:open
npm run cy:qa:open
npm run cy:sit:open
npm run cy:uat:open
```

## 11. Execute Specific Test Suites

The framework supports separate execution of UI, API and smoke test suites.

### Smoke Testing

```bash
npm run cy:smoke
```

### UI Testing

```bash
npm run cy:ui
```

### API Testing

```bash
npm run cy:api
```

## 12. Page Object Model (POM)

All application-specific page objects should be maintained inside:

`cypress/pages/`

Example:

```typescript
import BasePage from './BasePage';

class LoginPage extends BasePage {

  login(username: string, password: string) {
    cy.get('[data-testid="username"]').type(username);

    cy.get('[data-testid="password"]')
      .type(password, { log: false });

    cy.get('[data-testid="login-button"]').click();
  }
}

export default new LoginPage();
```

Page Objects help maintain reusable application interactions and separate test logic from UI implementation.

## 13. Writing Test Cases

Create test files inside:

`cypress/e2e/ui/`

Example:

```typescript
import LoginPage from '../../pages/LoginPage';

describe('Login Functionality', () => {

  beforeEach(() => {
    LoginPage.visitLoginPage();
  });

  it('should login successfully with valid credentials', () => {

    LoginPage.loginWithConfiguredCredentials();

    cy.url().should('include', '/dashboard');

  });

});
```

Follow the existing naming conventions when creating new test cases.

## 14. Custom Cypress Commands

Reusable commands should be maintained inside:

`cypress/support/commands/`

Examples include:

- Login and logout.
- Common element interactions.
- Reusable assertions.
- API authentication.
- Navigation.
- Common form operations.

Example:

```typescript
cy.login(username, password);

cy.verifyPageTitle('Dashboard');

cy.clickElement('[data-testid="profile"]');
```

## 15. API Automation

API automation test cases should be maintained inside:

`cypress/e2e/api/`

The framework supports:

- GET requests.
- POST requests.
- PUT requests.
- PATCH requests.
- DELETE requests.
- API authentication.
- Response status validation.
- Response body validation.
- Header validation.

Use Cypress `cy.request()` for API execution.

## 16. Test Data Management

Test data should be maintained separately from test scripts.

Recommended approaches:

- Cypress fixtures.
- JSON test data.
- Faker.js for dynamic data.
- API-based test data creation.
- Environment-specific datasets.

Example:

```typescript
cy.fixture('testdata').then((data) => {
  cy.log(data.username);
});
```

Avoid sharing mutable test data across parallel tests.

## 17. Reporting

The framework is designed to support Allure reporting.

Reports should provide:

- Test execution status.
- Test duration.
- Failure details.
- Screenshots.
- Execution history.
- Environment information.

Refer to `docs/reporting.md` for reporting configuration and execution instructions.

## 18. CI/CD Integration

The framework can be integrated with:

- GitHub Actions.
- Jenkins.
- Azure DevOps.
- GitLab CI/CD.

Recommended pipeline stages:

1. Source code checkout.
2. Dependency installation.
3. Code quality validation.
4. Environment configuration.
5. Cypress test execution.
6. Report generation.
7. Test result publishing.
8. Quality gate evaluation.

Refer to `docs/ci-cd.md` for detailed integration instructions.

## 19. Coding Standards

Follow these standards when contributing:

- Use TypeScript for automation development.
- Follow Page Object Model or application action patterns.
- Keep selectors centralized.
- Avoid hardcoded URLs and credentials.
- Prefer reusable custom commands.
- Use meaningful test descriptions.
- Keep test cases independent.
- Avoid arbitrary fixed waits.
- Use reliable assertions.
- Follow ESLint and Prettier rules.
- Maintain appropriate test coverage.

## 20. Security and Best Practices

- Never commit secrets or passwords.
- Use environment-specific credentials.
- Use secure secret management for CI/CD.
- Mask sensitive information in logs.
- Avoid using production credentials for automation.
- Use appropriate access permissions.
- Review third-party dependencies.
- Keep Cypress and dependencies updated.

## 21. Troubleshooting

| Issue | Suggested Solution |
|---|---|
| Cypress not opening | Verify Node.js and dependencies |
| Incorrect base URL | Check the selected environment JSON |
| Authentication failure | Verify environment credentials |
| Element not found | Verify application selectors |
| TypeScript compilation errors | Check tsconfig and type declarations |
| Test execution failure | Review screenshots and Cypress logs |
| Environment not loading | Verify environment parameter and configuration |

## 22. Contribution Guidelines

Automation testers are welcome to extend this framework.

1. Fork or clone the repository.
2. Create a feature branch.
3. Follow existing coding standards.
4. Add relevant automation coverage.
5. Validate the changes locally.
6. Submit a pull request.

Contributions that improve framework reusability, maintainability and scalability are welcome.

## 23. Future Enhancements

The following features can be incorporated as the framework evolves:

- Parallel test execution.
- Docker support.
- Accessibility testing using axe-core.
- Visual regression testing using Percy or Applitools.
- Advanced test analytics.
- Jira and test management integration.
- Enterprise authentication integrations.
- Centralized execution dashboards.

## 24. Project Objective

The objective of this repository is to provide the automation testing community with a common Cypress TypeScript foundation.

Any automation tester should be able to:

1. Clone the repository.
2. Install dependencies.
3. Configure application URLs.
4. Configure environment-specific credentials.
5. Update application-specific selectors.
6. Start writing and executing automated tests.

The framework aims to minimize setup effort and encourage standardized automation practices across projects and teams.

---

## Happy Testing!

**Clone. Configure. Automate. Execute.**

