import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores([
    'node_modules',
    'reports',
    'cypress/downloads',
    'cypress/results',
    'cypress/videos',
    'cypress/screenshots'
  ]),
  ...tseslint.configs.recommended
]);
