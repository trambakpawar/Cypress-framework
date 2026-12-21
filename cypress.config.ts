import { defineConfig } from 'cypress';
import dotenv from 'dotenv';

import { getEnvironmentConfig } from './config/env.config';

dotenv.config();

export default defineConfig({
  e2e: {
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',

    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,

    retries: {
      runMode: 2,
      openMode: 0
    },

    screenshotOnRunFailure: true,
    video: true,

    setupNodeEvents(on, config) {
      const environment =
        config.env.environment || 'qa';

      const envConfig =
        getEnvironmentConfig(environment);

      config.baseUrl = envConfig.baseUrl;

      config.env = {
        ...config.env,
        ...envConfig,
        username: process.env[
          `${environment.toUpperCase()}_USERNAME`
        ],
        password: process.env[
          `${environment.toUpperCase()}_PASSWORD`
        ]
      };

      return config;
    }
  }
});