describe('Users API', () => {
  it('returns a successful response', () => {
    cy.request('GET', '/api/users').its('status').should('eq', 200);
  });
});
