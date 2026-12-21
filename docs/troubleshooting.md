# Troubleshooting

## Cypress cannot connect to the application

Confirm that the application is running and that `CYPRESS_BASE_URL` points to the correct URL.

## TypeScript type errors

Run `npm run typecheck` and verify that custom Cypress commands are declared in `cypress/support/types/commands.d.ts`.
