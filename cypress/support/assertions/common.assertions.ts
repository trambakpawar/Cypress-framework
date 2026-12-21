export function expectVisible(selector: string): void {
  cy.get(selector).should('be.visible');
}
