# Framework Architecture

- `cypress/e2e` contains UI, API, and smoke test suites.
- `cypress/pages` contains page object models.
- `cypress/support` contains reusable commands, utilities, assertions, and Cypress types.
- `config` contains environment and selector configuration.
- `cypress/fixtures` contains test data.
- `cypress/results` contains generated Mochawesome JSON.
- `reports` contains the consolidated HTML report.

## Execution Flow

1. An npm script invokes Cypress.
2. `cypress.config.ts` loads the selected environment.
3. `config/env.config.ts` validates and returns environment values.
4. Support modules register custom commands.
5. Specs execute through page objects and utilities.
6. Cypress writes screenshots, videos, and JSON; npm generates HTML.
