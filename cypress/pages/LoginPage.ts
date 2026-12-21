import BasePage from './BasePage';
import { selectors } from '../../config/selectors.config';
import { appConfig } from '../../config/app.config';

class LoginPage extends BasePage {

  visitLoginPage() {
    this.visit('/login');
  }

  enterUsername(username: string) {
    this.enterText(
      selectors.login.username,
      username
    );
  }

  enterPassword(password: string) {
    this.enterText(
      selectors.login.password,
      password
    );
  }

  clickLogin() {
    this.click(selectors.login.loginButton);
  }

  login(username: string, password: string) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }

  loginWithConfiguredCredentials() {
    this.login(
      appConfig.credentials.username,
      appConfig.credentials.password
    );
  }
}

export default new LoginPage();