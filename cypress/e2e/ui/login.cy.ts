import LoginPage from '../../pages/LoginPage';
import { selectors } from '../../config/selectors.config';

describe('Login Functionality', () => {

  beforeEach(() => {
    LoginPage.visitLoginPage();
  });

  it('should login successfully with valid credentials', () => {

    LoginPage.loginWithConfiguredCredentials();

    cy.url().should('include', '/dashboard');

    cy.get(selectors.dashboard.title)
      .should('be.visible');

  });

});