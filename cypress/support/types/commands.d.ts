export {};

declare global {
  namespace Cypress {
    interface Chainable {
      login(username: string, password: string): Chainable<void>;

      verifyPageTitle(title: string): Chainable<void>;

      clickElement(selector: string): Chainable<void>;
    }
  }
}