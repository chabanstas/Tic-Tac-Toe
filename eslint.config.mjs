import js from '@eslint/js';
import globals from 'globals';
import pluginReact from 'eslint-plugin-react';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.{js, jsx}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser },
  },
  {
    rules: {},
  },
  {
    files: ['**/*.js'],
    languageOptions: { sourceType: 'script' },
  },
  pluginReact.configs.flat.recommended,
]);
