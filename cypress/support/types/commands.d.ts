export {};

declare global {
  namespace Cypress {
    interface Chainable {
      login(username: string, password: string): Chainable<void>;

      verifyPageTitle(title: string): Chainable<void>;

      clickElement(selector: string): Chainable<void>;
      getByTestId(testId: string): Chainable<JQuery<HTMLElement>>;
      apiRequest(
        method: Cypress.HttpMethod,
        url: string,
        body?: object,
      ): Chainable<Cypress.Response<unknown>>;
    }
  }
}
