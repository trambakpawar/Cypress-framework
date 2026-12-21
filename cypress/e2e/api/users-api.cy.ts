describe('Users API', () => {
  it('returns a successful response', () => {
    cy.request({
      method: 'GET',
      url: `${Cypress.env('apiUrl')}/api/users`,
    })
      .its('status')
      .should('eq', 200);
  });
});
