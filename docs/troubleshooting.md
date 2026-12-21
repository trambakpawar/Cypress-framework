# Troubleshooting

## Cypress cannot connect

Replace the placeholder URL in `config/environments/<environment>.json` with a real application URL. Verify the application is reachable.

## TypeScript type errors

Run `npm run typecheck` and verify that custom Cypress commands are declared in `cypress/support/types/commands.d.ts`.

## Missing dotenv

Run `npm ci`. `dotenv` is declared in `package.json`.

## Invalid environment

Use `dev`, `qa`, `sit`, or `uat`:

```bash
npx cypress run --env environment=qa
```

## Missing credentials

Copy `.env.example` to `.env` and set credentials for the selected environment. In GitHub Actions, configure repository secrets.

## Browser not found

Install Chrome, Firefox, or Edge locally. `electron` is provided by Cypress and does not require a separate browser.

## Report not generated

Run `npm run report` after at least one JSON result exists in `cypress/results/`. Open `reports/mochawesome.html`.
