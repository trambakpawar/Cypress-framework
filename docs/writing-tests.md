# Writing Tests

Place tests under `cypress/e2e/ui`, `cypress/e2e/api`, or `cypress/e2e/smoke`.

Use a page object for UI interactions:

```typescript
describe('Login', () => {
  beforeEach(() => {
    LoginPage.visitLoginPage();
  });

  it('signs in', () => {
    LoginPage.loginWithConfiguredCredentials();
    cy.url().should('include', '/dashboard');
  });
});
```

Centralize locators in `config/selectors.config.ts`, static data in `cypress/fixtures`, reusable Cypress operations in `cypress/support/commands`, and page behavior in `cypress/pages`.

Run the focused spec:

```bash
npx cypress run --env environment=qa --spec "cypress/e2e/ui/login.cy.ts"
```
