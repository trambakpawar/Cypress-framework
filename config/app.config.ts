export const appConfig = {
  baseUrl: Cypress.config('baseUrl'),

  credentials: {
    username: Cypress.env('username'),
    password: Cypress.env('password'),
  },

  timeouts: {
    default: 10000,
    pageLoad: 30000,
  },
};
