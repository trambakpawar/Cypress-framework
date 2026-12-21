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

## 8. High-Level Architecture

The framework separates test entry points, test behavior, configuration, and evidence generation. Specifications describe intent; page objects and custom commands implement behavior; configuration selects the target environment; and Cypress produces retryable results and failure evidence.

```mermaid
flowchart LR
    Developer["Developer / CI runner"] --> NPM["npm scripts"]
    NPM --> Cypress["Cypress 13 runner"]
    Cypress --> Config["Environment and runtime configuration"]
    Config --> Env["DEV / QA / SIT / UAT JSON"]
    Config --> Secrets["Environment variables"]
    Cypress --> Specs["Smoke / UI / API specs"]
    Specs --> POM["Page Object Models"]
    Specs --> Commands["Reusable Cypress commands"]
    Specs --> Utils["Utilities and fixtures"]
    POM --> AUT["Application under test"]
    Commands --> AUT
    Utils --> AUT
    Cypress --> Evidence["Screenshots / videos"]
    Cypress --> Results["Mochawesome JSON"]
    Results --> Report["Consolidated HTML report"]
```

GitHub Actions provides the hosted execution environment. It supplies the selected suite, environment, browser, and secrets, runs Cypress, then uploads results, screenshots, videos, and reports as workflow artifacts.

```mermaid
flowchart TD
    Trigger["Push / pull request / schedule / manual dispatch"] --> Checkout["Checkout repository"]
    Checkout --> Node["Setup Node.js 20"]
    Node --> Install["npm ci"]
    Install --> Run["Run Cypress suite"]
    Run --> Results["JSON, screenshots, videos"]
    Results --> Merge["Merge Mochawesome JSON"]
    Merge --> HTML["Generate HTML report"]
    HTML --> Upload["Upload cypress artifacts"]
```

## 9. Low-Level Architecture

The runtime has one primary configuration path and a thin support layer.

```mermaid
sequenceDiagram
    participant NPM as npm script
    participant CFG as cypress.config.ts
    participant ENV as env.config.ts
    participant OS as Process environment
    participant SUP as support/e2e.ts
    participant SPEC as Cypress spec
    participant POM as Page Object
    participant APP as Application

    NPM->>CFG: Run Cypress with --env environment=name
    CFG->>ENV: getEnvironmentConfig(name)
    ENV-->>CFG: baseUrl, apiUrl, environment
    CFG->>OS: Read NAME_USERNAME / NAME_PASSWORD
    CFG->>SUP: Register support modules
    SUP-->>CFG: Custom command types and implementations
    NPM->>SPEC: Execute selected spec pattern
    SPEC->>POM: Call typed page behavior
    POM->>APP: cy.visit / cy.get / cy.request
    APP-->>POM: DOM or HTTP response
    POM-->>SPEC: Cypress chain / assertion
    SPEC-->>NPM: Result, retries, evidence, exit status
```

| Layer                | Responsibility                                   | Main locations                                                            |
| -------------------- | ------------------------------------------------ | ------------------------------------------------------------------------- |
| Entry point          | Discovers specs and starts the Cypress process   | `package.json`, `cypress.config.ts`                                       |
| Environment layer    | Validates environment names and exposes URLs     | `config/env.config.ts`, `config/environments/*.json`                      |
| Runtime values       | Reads credentials and exposes shared settings    | `config/app.config.ts`, process environment                               |
| Support layer        | Registers commands and shared assertion behavior | `cypress/support/`                                                        |
| Domain behavior      | Encapsulates UI navigation and interactions      | `cypress/pages/`                                                          |
| Locators             | Centralizes stable selectors                     | `config/selectors.config.ts`                                              |
| Test intent          | Defines independent behavior scenarios           | `cypress/e2e/{ui,api,smoke}/`                                             |
| Evidence and reports | Captures failures and combines Mochawesome JSON  | `cypress/results/`, `cypress/screenshots/`, `cypress/videos/`, `reports/` |

## 10. Framework Design

### Layering rules

1. Specs describe test intent and assertions.
2. UI interactions belong in page object methods.
3. Stable selectors belong in `config/selectors.config.ts`.
4. Cross-test UI or API operations belong in typed Cypress custom commands.
5. General, reusable logic belongs in `cypress/support/utilities/`.
6. Static test data belongs in `cypress/fixtures/`; generated data may use Faker.
7. Environment URLs and names belong in `config/environments/*.json`.
8. Credentials belong only in environment variables or CI secrets.

### Spec lifecycle

- Each spec is independent and owns its setup and cleanup.
- `beforeEach` prepares only the state needed by the spec.
- Assertions use Cypress retry behavior rather than fixed sleeps.
- Retries are enabled in run mode and disabled in open mode.
- Failure screenshots and videos are enabled by Cypress configuration.
- HTTP and UI failures must remain diagnosable through command output and artifacts.

### Extensibility rules

- Add a UI suite under `cypress/e2e/ui/`.
- Add a smoke suite under `cypress/e2e/smoke/`.
- Add an API suite under `cypress/e2e/api/`.
- Add or update a page object instead of duplicating selectors or user flows.
- Add a Cypress command implementation and matching declaration together.
- Add environment support only for a real, defined application target.

## 11. Architecture Decision Records

| ADR     | Decision                                                                | Status   | Rationale                                                                                                             |
| ------- | ----------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------- |
| ADR-001 | Use Cypress 13 with TypeScript                                          | Accepted | Cypress and TypeScript provide browser execution, command retry, debugging, and typed test code in one workflow.      |
| ADR-002 | Use folder-based suites instead of a runtime tag plugin                 | Accepted | Suite folders map directly to `--spec` patterns and need no additional dependency.                                    |
| ADR-003 | Use Page Object Models for reusable UI behavior                         | Accepted | POMs keep selectors and repeated interactions out of specs while the suite remains small.                             |
| ADR-004 | Centralize locators in `config/selectors.config.ts`                     | Accepted | Shared, stable `data-testid` selectors reduce duplicate locator strings.                                              |
| ADR-005 | Store environment URLs in JSON and credentials in environment variables | Accepted | This keeps environment selection reproducible while preventing secret values from entering source files.              |
| ADR-006 | Use Mochawesome JSON plus consolidated HTML reports                     | Accepted | It is simple to merge across specs and run locally or in GitHub Actions.                                              |
| ADR-007 | Use GitHub Actions matrix and spec isolation                            | Accepted | It provides smoke/regression isolation without introducing a separate Cypress Cloud dependency.                       |
| ADR-008 | Do not enable Cypress Cloud `--record`/`--parallel`                     | Accepted | The repository has no configured project or record key; parallelism remains runner-job isolation.                     |
| ADR-009 | Enable screenshot, video, and two run-mode retries                      | Accepted | Evidence and retry improve diagnosis, but retries remain disabled in open mode to avoid masking interactive behavior. |

New technical decisions should add a short ADR here: context, decision, alternatives considered, consequences, and status.

## 12. Trade-Off Analysis

| Choice                                 | Benefit                                               | Cost or risk                                                      | Mitigation                                                                                     |
| -------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Cypress over a lower-level browser API | Fast setup, browser UI, retryable commands, debugging | Cypress-specific patterns and browser constraints                 | Keep framework logic in POMs/utilities where practical and avoid Cypress internals in specs.   |
| Page objects                           | Encapsulation and reusability                         | POM maintenance can lag UI changes                                | Cover POM methods with smoke tests and centralize selectors.                                   |
| Central selectors                      | One update point for locator changes                  | Poor locator names still propagate everywhere                     | Prefer stable `data-testid` selectors and remove brittle XPath.                                |
| Environment JSON                       | Readable local and CI configuration                   | Placeholder URLs can look runnable when the target is unavailable | Fail or document external-host limitations; never invent real URLs.                            |
| Environment secrets                    | Avoid credentials in source                           | Secrets differ across local and hosted environments               | Document all names and validate required credentials for login suites.                         |
| Mochawesome                            | Portable local/CI HTML evidence                       | Merge scripts need generated JSON                                 | Generate reports only after JSON exists and upload artifacts with `if-no-files-found: ignore`. |
| Run-mode retries                       | Reduces transient failure noise                       | Excess retries can hide unstable tests                            | Keep the baseline small, disable open-mode retries, and fix repeated flaky tests.              |
| Folder suites                          | Simple execution and low dependency cost              | No runtime tag filtering                                          | Use clear folder names and `--spec`; add tagging only when suite volume requires it.           |
| GitHub Actions                         | Native repository integration and artifacts           | Runner limits and browser availability vary                       | Pin Node/npm, upload evidence, and document external runner limitations.                       |
| Smoke/regression matrix                | Clear separation of fast and broad coverage           | Matrix can run duplicate specs or skip suites based on conditions | Keep suite membership explicit and maintain workflow conditions with tests.                    |

## 13. Execution Strategy

### Local execution

1. Install dependencies with `npm ci`.
2. Select a real target environment and configure credentials.
3. Run static checks.
4. Run the smallest failing or changed spec in headed or headless mode.
5. Expand to the smoke suite, then the relevant regression suite.
6. Generate and inspect the HTML report when JSON results are available.

```bash
npm run typecheck
npm run lint
npm run format:check
npx cypress run --env environment=qa --spec "cypress/e2e/ui/login.cy.ts"
npm run cy:smoke
npm run report
```

### CI execution

- Push and pull request events run the workflow.
- Weekdays at 02:00 UTC run the scheduled suite.
- Manual runs select `dev`, `qa`, `sit`, or `uat`, a browser, and smoke or regression.
- Dependencies are installed with `npm ci`.
- Cypress writes run evidence before the report step.
- Always-on artifact steps upload available results and evidence.

### Promotion strategy

Use this validation sequence for application changes:

1. Developer smoke test against the relevant environment.
2. Pull request static checks and smoke suite.
3. Scheduled or release smoke and regression runs.
4. Promote only after failures are reproduced or accepted application limitations are documented.

Cypress Cloud/project-level sharding is not a current requirement. Add it only after repository record credentials and a defined parallelization policy exist.

## 14. Coding Standards

- Use strict TypeScript and existing classes/types; do not introduce `as any` or untyped public APIs.
- Keep specs independent and deterministic.
- Use `describe`/`it` names that describe behavior and expected outcome.
- Put UI interactions in page objects, not specs.
- Put stable locators in `config/selectors.config.ts`.
- Prefer `data-testid` selectors over CSS hierarchy or XPath.
- Use Cypress assertions and retryable commands; do not add fixed sleeps.
- Keep custom command names synchronized with `cypress/support/types/commands.d.ts`.
- Put static data in fixtures and generated test data in Faker helpers or fixtures.
- Never log or commit passwords, tokens, real personal data, or `.env` files.
- Mask sensitive values in Cypress command options and screenshots.
- Clean application state and restore test state so specs do not depend on another spec.
- Run `npm run typecheck`, `npm run lint`, `npm run format:check`, and the smallest relevant spec before committing.

## 15. Maintenance Strategy

### Routine ownership

| Cadence                   | Action                                                                                         |
| ------------------------- | ---------------------------------------------------------------------------------------------- |
| Every change              | Update affected spec, POM, selector, command type, fixture, or documentation.                  |
| Weekly                    | Review scheduled CI failures and flaky specs.                                                  |
| Monthly                   | Review dependency updates, Node and browser compatibility, lint, and report size.              |
| Per environment change    | Update only the relevant JSON and CI secrets; document credential owners and rotation.         |
| Per application UI change | Update POM and selector config, then run the relevant UI smoke and regression suite.           |
| Per framework change      | Update the ADR, README, architecture docs, scripts/workflow, and relevant validation commands. |

### Dependency maintenance

- Change dependencies in `package.json` intentionally; do not edit `package-lock.json` manually.
- Run `npm ci` for validation and CI.
- Test Node 20 compatibility when adding or updating packages.
- Verify Cypress browser compatibility before upgrading Cypress.
- Re-run report generation after reporter or merge-package changes.

### Flakiness response

1. Reproduce the failure locally with the same spec and environment.
2. Check whether retries hide a transient application issue.
3. Inspect screenshots, videos, and Cypress command output.
4. Replace waits and shared state with retryable assertions and explicit setup.
5. Quarantine or remove repeated noise only after the cause and ownership are documented.

### Documentation maintenance

Keep README, package scripts, workflow behavior, and docs synchronized. In particular, when scripts or suite names change:

- Update `package.json` scripts.
- Update `.github/workflows/cypress.yml`.
- Update the README and `docs/ci-cd.md`.
- Update framework architecture documentation and ADR status.
- Never document a script or capability that is not implemented.

## 16. Environment Configuration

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

## 17. Credential and Secret Configuration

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

## 18. Browser Configuration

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

## 19. Executing Tests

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

## 20. Reports

Every run creates JSON files in `cypress/results/` and, on failure, screenshots in `cypress/screenshots/`; video is enabled in `cypress.config.ts`.

Generate the consolidated HTML report:

```bash
npm run report
open reports/mochawesome.html
```

On Windows, open `reports/mochawesome.html` from Explorer. The HTML report is one self-contained file.

## 21. Static Checks

```bash
npm run typecheck
npm run lint
npm run format:check
npm run format
```

Fix type/lint errors before opening a pull request.

## 22. Add a Test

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

## 23. Update a Test or Page Object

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

## 24. Debug Failures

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

## 25. Git and GitHub Workflow

```bash
git switch -c feature/my-test-update
git status
git add cypress config docs
git diff --staged
git commit -m "Add profile smoke test"
git push -u origin feature/my-test-update
```

Open a pull request from the feature branch to the original repository default branch. CI runs automatically on the pull request.

## 26. CI/CD Pipeline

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

## 27. CI Report Access

Open the workflow run, select the Cypress job, and download the `cypress-*` artifact. Extract it; open `reports/mochawesome.html`, or inspect the downloaded screenshots/videos.

## 28. Beginner End-to-End Guide

See [docs/beginner-guide.md](docs/beginner-guide.md) for all 24 lifecycle steps, from software installation through pull request completion.

## 29. Best Practices

- Keep test IDs stable and avoid brittle XPath.
- Each test must create its own state and clean up its data.
- Prefer POM methods over direct selectors in specs.
- Assert outcomes, not sleeps.
- Never log secrets.
- Keep specs independent and deterministic.
- Run typecheck, lint, formatting, then the smallest relevant spec before pushing.

## 30. Frequently Asked Questions

**Can I run without real credentials?** Yes for public API/smoke tests, but login tests require valid configured credentials.

**Can I add a database validation?** Yes, add a typed utility and call it from setup; do not commit database credentials.

**Why is all regression sample code failing?** The repository currently contains example hosts and no target application. Configure real hosts and credentials first.

**Where are reports?** Generate with `npm run report`; HTML is in `reports/mochawesome.html`.

## 31. Detailed Documentation

- [Framework architecture](docs/framework-architecture.md)
- [Installation](docs/installation.md)
- [Writing tests](docs/writing-tests.md)
- [Troubleshooting](docs/troubleshooting.md)
- [CI/CD](docs/ci-cd.md)
- [Beginner guide](docs/beginner-guide.md)
- [Framework assessment](docs/framework-assessment.md)
