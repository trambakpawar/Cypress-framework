Cypress.Commands.add('login', (username: string, password: string) => {
  cy.get('[data-testid="username"]').type(username);
  cy.get('[data-testid="password"]').type(password, { log: false });
  cy.get('[data-testid="login-button"]').click();
});

Cypress.Commands.add('verifyPageTitle', (title: string) => {
  cy.title().should('include', title);
});

Cypress.Commands.add('clickElement', (selector: string) => {
  cy.get(selector).should('be.visible').click();
});
