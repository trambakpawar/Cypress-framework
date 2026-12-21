Cypress.Commands.add(
  'apiRequest',
  (method: Cypress.HttpMethod, url: string, body?: object) => {
    return cy.request({ method, url, body });
  },
);
