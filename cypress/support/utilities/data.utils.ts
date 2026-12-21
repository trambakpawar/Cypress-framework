export function loadFixture<T>(fixtureName: string): Cypress.Chainable<T> {
  return cy.fixture(fixtureName);
}
