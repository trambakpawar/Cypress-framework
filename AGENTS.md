# AI Agent Instructions

## Architecture

- Cypress specs belong in `cypress/e2e/{ui,api,smoke}/`.
- Page Object Models belong in `cypress/pages/`.
- Shared selectors belong in `config/selectors.config.ts`.
- Environment URLs belong in `config/environments/*.json`.
- Static test data belongs in `cypress/fixtures/`.
- Reusable Cypress commands belong in `cypress/support/commands/`.
- General helpers belong in `cypress/support/utilities/`.
- Custom command names and types must remain synchronized in `cypress/support/types/commands.d.ts`.

## Coding Rules

- Use TypeScript strict typing and existing classes/helpers.
- Keep specs independent; do not rely on another spec's state.
- Put UI interactions in page objects, not in specs.
- Use stable `data-testid` selectors.
- Use Cypress assertions and retryable commands instead of fixed sleeps.
- Clear sensitive values from logs and screenshots.
- Never commit `.env`, credentials, tokens, or real personal data.
- Preserve existing behavior unless the user explicitly requests a change.

## Adding or Updating Tests

1. Inspect existing page objects and selectors before introducing duplicates.
2. Add or update the spec and only necessary supporting files.
3. Use fixtures or Faker for test data; fixture files must not contain secrets.
4. Add failure evidence through Cypress defaults.
5. Run `npm run typecheck`, `npm run lint`, `npm run format:check`, and the smallest relevant spec.
6. Report external credential/application limitations instead of claiming execution passed.

## Validation

- Do not document a script or feature until it exists.
- Keep README and `docs/` synchronized with package scripts and workflow behavior.
- Do not alter environment JSON URLs to invented real values.
- Do not modify `package-lock.json` manually.
- `.github/workflows/cypress.yml` must use npm scripts/configuration consistent with local execution.
