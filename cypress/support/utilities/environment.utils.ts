export class EnvironmentUtils {

  static getEnvironment(): string {
    return Cypress.env('environment');
  }

  static getUsername(): string {
    return Cypress.env('username');
  }

  static getPassword(): string {
    return Cypress.env('password');
  }

  static getApiUrl(): string {
    return Cypress.env('apiUrl');
  }

  static getBaseUrl(): string {
    return Cypress.config('baseUrl') || '';
  }
}