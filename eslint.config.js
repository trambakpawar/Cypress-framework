const { defineConfig, globalIgnores } = require('eslint/config');
const tseslint = require('typescript-eslint');

module.exports = defineConfig([
  globalIgnores(['node_modules', 'reports', 'cypress/downloads']),
  tseslint.configs.recommended,
]);
