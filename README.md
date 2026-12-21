# Cypress TypeScript Enterprise Automation Framework

A reusable Cypress and TypeScript framework for UI and API automation. It includes environment configuration, Page Object Models, reusable Cypress commands, fixtures, screenshots, video recording, Mochawesome HTML reports, linting, and GitHub Actions CI.

## 1. Framework Overview

Run smoke, UI, API, and full regression tests against DEV, QA, SIT, or UAT. The repository is designed for beginners and intentionally keeps one simple execution path: npm scripts call Cypress, Cypress loads an environment JSON file, and test code uses pages, fixtures, commands, and utilities.

## 2. Framework Objectives

- Keep tests readable and isolated.
- Reuse UI selectors and application behavior through page objects.
- Separate environment data, credentials, test data, and test code.
- Produce failure evidence and HTML reports.
- Run the same commands locally and in CI.

## 3. Technology Stack

| Technology     | Purpose                                     |
| -------------- | ------------------------------------------- |
| Cypress 13     | UI/API test execution                       |
| TypeScript     | Type-safe test code                         |
| Node.js 20/npm | Runtime and dependencies                    |
| Mochawesome    | HTML/JSON test reports                      |
| ESLint 9       | Static code quality                         |
| Prettier       | Formatting                                  |
| Faker.js       | Optional generated test data                |
| GitHub Actions | Push, pull request, schedule, and manual CI |

## 4. Prerequisites

Install:

- [Git](https://git-scm.com/downloads)
- Node.js 20 LTS and npm
- Visual Studio Code
- Chrome (other browsers depend on local/runner installation)

Verify:

```bash
git --version
node --version
npm --version
```

Run commands from the repository root, the directory containing `package.json`.

## 5. Fork, Clone, and Setup

1. Fork the repository on GitHub.
2. Clone your fork:

   ```bash
   git clone https://github.com/<YOUR_USERNAME>/Cypress.git
   cd Cypress
   ```

3. Install dependencies:

   ```bash
   npm ci
   ```

   Use `npm ci` for reproducible installs. Use `npm install` only when intentionally changing dependencies.

## 6. Project Structure

```text
cypress/e2e/ui/          UI specifications
cypress/e2e/api/         API specifications
cypress/e2e/smoke/       Fast smoke specifications
cypress/pages/           Page Object Models
cypress/support/         Commands, assertions, types, utilities
cypress/fixtures/        Static test data
config/environments/     DEV, QA, SIT, UAT URLs
config/env.config.ts     Environment loader
config/app.config.ts     Shared Cypress runtime values
config/selectors.config.ts  Centralized locators
.github/workflows/       GitHub Actions workflow
docs/                    Detailed framework guides
reports/                 Generated HTML report output
```

Beginner rule: add tests under `cypress/e2e`, locators under `config/selectors.config.ts`, reusable UI behavior under `cypress/pages`, and static data under `cypress/fixtures`.

## 7. Architecture and Execution Flow

1. npm starts Cypress.
2. `cypress.config.ts` reads `--env environment=<name>`.
3. `config/env.config.ts` loads the matching JSON file.
4. Cypress sets `baseUrl`, `apiUrl`, and environment credentials.
5. `cypress/support/e2e.ts` registers custom commands.
6. A spec runs with setup, test actions, assertions, and automatic failure evidence.

## 8. Environment Configuration

| Environment | File                           | Config name |
| ----------- | ------------------------------ | ----------- |
| DEV         | `config/environments/dev.json` | `dev`       |
| QA          | `config/environments/qa.json`  | `qa`        |
| SIT         | `config/environments/sit.json` | `sit`       |
| UAT         | `config/environments/uat.json` | `uat`       |

The JSON files currently contain example hosts. Replace them with real application hosts before executing tests:

```json
{
  "environment": "QA",
  "baseUrl": "https://your-qa-host.example",
  "apiUrl": "https://your-qa-api.example"
}
```

Do not put passwords in these JSON files.

## 9. Credential and Secret Configuration

Copy the example file:

```bash
cp .env.example .env
```

Set variables for the environment you use:

```dotenv
QA_USERNAME=your-test-user
QA_PASSWORD=your-test-password
```

Supported names are `DEV_*`, `QA_*`, `SIT_*`, and `UAT_*`. `.env` is ignored by Git. Never commit real credentials.

## 10. Browser Configuration

Open Cypress:

```bash
npm run cy:qa:open
```

Run headlessly:

```bash
npm run cy:qa
npm run cy:chrome
npm run cy:firefox
npm run cy:edge
```

Only browsers installed on the machine can be selected.

## 11. Executing Tests

The `cy:qa` script runs the complete QA suite headlessly. Expected result: Cypress prints passing/failing spec counts and exits nonzero when a spec fails.

```bash
npm run cy:qa
npm run cy:dev
npm run cy:sit
npm run cy:uat
```

Run one spec:

```bash
npx cypress run --env environment=qa --spec "cypress/e2e/ui/login.cy.ts"
```

Run smoke tests:

```bash
npm run cy:smoke
```

Run all regression tests:

```bash
npm run cy:regression
```

Run headed mode:

```bash
npm run cy:headed
npx cypress run --headed --env environment=qa --spec "cypress/e2e/ui/login.cy.ts"
```

Tagging is currently implemented by suite folders/spec paths, not custom runtime tags. Use `--spec` or a suite npm script until a tag plugin is added.

Parallel execution in GitHub Actions uses job/spec isolation. Cypress Cloud parallel recording is not configured; do not add `--parallel`/`--record` unless a Cypress Cloud project and record key are intentionally configured.

## 12. Reports

Every run creates JSON files in `cypress/results/` and, on failure, screenshots in `cypress/screenshots/`; video is enabled in `cypress.config.ts`.

Generate the consolidated HTML report:

```bash
npm run report
open reports/mochawesome.html
```

On Windows, open `reports/mochawesome.html` from Explorer. The HTML report is one self-contained file.

## 13. Static Checks

```bash
npm run typecheck
npm run lint
npm run format:check
npm run format
```

Fix type/lint errors before opening a pull request.

## 14. Add a Test

Create `cypress/e2e/ui/profile.cy.ts`:

```typescript
import DashboardPage from '../../pages/DashboardPage';

describe('Profile smoke', { tags: ['@smoke'] }, () => {
  it('opens the dashboard', () => {
    DashboardPage.visit();
    cy.get('[data-testid="dashboard-title"]').should('be.visible');
  });
});
```

The suite currently does not execute tags; placing smoke tests under `cypress/e2e/smoke/` makes them runnable by `npm run cy:smoke`.

## 15. Update a Test or Page Object

- Update spec behavior in `cypress/e2e/**/*.cy.ts`.
- Update reusable page behavior in `cypress/pages/*.ts`.
- Update selectors in `config/selectors.config.ts`.
- Keep test data in `cypress/fixtures/*.json`.

Example login:

```typescript
LoginPage.visitLoginPage();
LoginPage.loginWithConfiguredCredentials();
cy.url().should('include', '/dashboard');
```

Do not add credentials to specs or fixtures.

## 16. Debug Failures

1. Run only the failing spec.
2. Open Cypress headed mode.
3. Read the Cypress command log and browser console.
4. Inspect `cypress/screenshots/`.
5. If video was enabled, inspect `cypress/videos/`.
6. Check the URL and credentials for the selected environment.
7. Run `npm run typecheck` and `npm run lint`.

Common errors:

- `Cannot find module 'dotenv'`: run `npm ci`.
- `Invalid environment`: use `dev`, `qa`, `sit`, or `uat`.
- Login does not redirect: verify credentials, login route, and selector.
- Browser missing: install it or select an installed browser.
- Sample URL unreachable: replace `config/environments/*.json` example hosts with real hosts.

## 17. Git and GitHub Workflow

```bash
git switch -c feature/my-test-update
git status
git add cypress config docs
git diff --staged
git commit -m "Add profile smoke test"
git push -u origin feature/my-test-update
```

Open a pull request from the feature branch to the original repository default branch. CI runs automatically on the pull request.

## 18. CI/CD Pipeline

The workflow is `.github/workflows/cypress.yml`.

It runs:

- On every push and pull request.
- On weekdays at 02:00 UTC.
- Manually through **Actions > Cypress Tests > Run workflow**.
- A smoke suite by default for push/PR/manual selection.
- The selected environment/browser and suite for manual runs.
- Dependency installation with npm caching.
- Screenshots, videos, JSON results, and HTML reports as artifacts.

Schedule behavior: the workflow runs smoke and regression suites.

Required repository secrets are optional unless credentials are needed:

| Secret                         | Environment |
| ------------------------------ | ----------- |
| `DEV_USERNAME`, `DEV_PASSWORD` | DEV         |
| `QA_USERNAME`, `QA_PASSWORD`   | QA          |
| `SIT_USERNAME`, `SIT_PASSWORD` | SIT         |
| `UAT_USERNAME`, `UAT_PASSWORD` | UAT         |

In GitHub: **Settings > Secrets and variables > Actions > New repository secret**. Secrets do not appear in logs.

## 19. CI Report Access

Open the workflow run, select the Cypress job, and download the `cypress-*` artifact. Extract it; open `reports/mochawesome.html`, or inspect the downloaded screenshots/videos.

## 20. Beginner End-to-End Guide

See [docs/beginner-guide.md](docs/beginner-guide.md) for all 24 lifecycle steps, from software installation through pull request completion.

## 21. Best Practices

- Keep test IDs stable and avoid brittle XPath.
- Each test must create its own state and clean up its data.
- Prefer POM methods over direct selectors in specs.
- Assert outcomes, not sleeps.
- Never log secrets.
- Keep specs independent and deterministic.
- Run typecheck, lint, formatting, then the smallest relevant spec before pushing.

## 22. Frequently Asked Questions

**Can I run without real credentials?** Yes for public API/smoke tests, but login tests require valid configured credentials.

**Can I add a database validation?** Yes, add a typed utility and call it from setup; do not commit database credentials.

**Why is all regression sample code failing?** The repository currently contains example hosts and no target application. Configure real hosts and credentials first.

**Where are reports?** Generate with `npm run report`; HTML is in `reports/mochawesome.html`.

## 23. Detailed Documentation

- [Framework architecture](docs/framework-architecture.md)
- [Installation](docs/installation.md)
- [Writing tests](docs/writing-tests.md)
- [Troubleshooting](docs/troubleshooting.md)
- [CI/CD](docs/ci-cd.md)
- [Beginner guide](docs/beginner-guide.md)
- [Framework assessment](docs/framework-assessment.md)
