# CI/CD Guide

The GitHub Actions workflow is [`.github/workflows/cypress.yml`](../.github/workflows/cypress.yml).

## Triggers

- Push
- Pull request
- Manual `workflow_dispatch`
- Weekday schedule at 02:00 UTC

## Manual Execution

Open **Actions > Cypress Tests > Run workflow**, select environment, browser, and smoke/regression suite, then start the run.

## Execution Flow

1. Checkout source.
2. Setup Node.js 20 with npm caching.
3. Run `npm ci`.
4. Run Cypress with the selected browser, environment, and spec.
5. Generate an HTML report when JSON results exist.
6. Upload result, screenshot, video, and report artifacts.

## Secrets

Configure repository secrets under **Settings > Secrets and variables > Actions**:

- `DEV_USERNAME`, `DEV_PASSWORD`
- `QA_USERNAME`, `QA_PASSWORD`
- `SIT_USERNAME`, `SIT_PASSWORD`
- `UAT_USERNAME`, `UAT_PASSWORD`

Environment URLs are not secrets. Store them in `config/environments/*.json`.

## Reports

Open the completed workflow, download `cypress-*`, and open `reports/mochawesome.html`. Screenshots and videos are included when generated.

## Failure Troubleshooting

Reproduce the exact spec locally with the environment name and browser. Check application availability, credentials, browser installation, and output in the workflow log and artifacts.
