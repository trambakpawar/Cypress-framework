# Beginner End-to-End Guide

This guide assumes no prior framework setup.

## 1. Understand the framework

The framework runs Cypress tests with TypeScript. UI behavior uses page objects, environment data comes from `config/environments/*.json`, and credentials come from `.env` locally or GitHub Secrets in CI.

## 2. Install software

Install Git, Node.js 20, npm, VS Code, and Chrome. Verify:

```bash
git --version
node --version
npm --version
```

## 3. Fork the repository

Open the original GitHub repository and select **Fork**. The fork is your writable copy.

## 4. Clone your fork

```bash
git clone https://github.com/<YOUR_USERNAME>/Cypress.git
cd Cypress
```

## 5. Open the project

Open VS Code, choose **File > Open Folder**, and select the `Cypress` directory.

## 6. Install dependencies

```bash
npm ci
```

Expected: dependencies install and `node_modules/` is created.

## 7. Configure environment

```bash
cp .env.example .env
```

Replace QA example URLs in `config/environments/qa.json` and add QA credentials to `.env`.

## 8. Execute an existing test

```bash
npm run cy:smoke
```

Expected: Cypress starts headlessly and reports pass/fail; the sample host must be replaced for success.

## 9. Understand execution flow

Test discovery is `cypress/e2e/**/*.cy.ts`. The config loads the selected environment, support commands register, then Cypress executes the spec.

## 10. Locate an existing test

Start with `cypress/e2e/ui/login.cy.ts`. It uses `LoginPage`.

## 11. Understand supporting code

Read `cypress/pages/LoginPage.ts`, `config/selectors.config.ts`, `cypress/fixtures/testdata.json`, and `cypress/support/e2e.ts`.

## 12. Update an existing test

Example: update the login assertion in `cypress/e2e/ui/login.cy.ts` only after confirming the real application route and title.

## 13. Create a new test

Create a spec under the appropriate suite folder and use a POM method:

```typescript
describe('Application smoke', () => {
  it('shows the page body', () => {
    cy.visit('/');
    cy.get('body').should('be.visible');
  });
});
```

## 14. Execute the modified test

```bash
npx cypress run --env environment=qa --spec "cypress/e2e/ui/login.cy.ts"
```

## 15. Debug failures

Use headed mode:

```bash
npx cypress open --env environment=qa
```

Then inspect the command log and `cypress/screenshots/`.

## 16. Generate and analyze reports

```bash
npm run report
```

Open `reports/mochawesome.html` and review spec, duration, error, and failure details.

## 17. Run regression

```bash
npm run cy:regression
```

## 18. Create a branch

```bash
git switch -c feature/update-login-test
```

## 19. Commit

```bash
npm run typecheck
npm run lint
git diff
git add cypress config docs README.md
git diff --staged
git commit -m "Update login test"
```

## 20. Push

```bash
git push -u origin feature/update-login-test
```

## 21. Create a pull request

On GitHub, compare the feature branch with the original repository default branch and select **Create pull request**.

## 22. Observe CI

Open **Actions** and select the pull-request Cypress workflow run. A green status means the pipeline commands passed. If it fails, read the command output and artifacts.

## 23. Resolve pipeline failures

Download `cypress-*` artifacts, reproduce the failing spec locally with the same environment, fix it, rerun static checks and the spec, then commit and push.

## 24. Complete the pull request

Confirm checks are green and request/complete review according to repository policy, then merge the pull request.
