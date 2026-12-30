import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import prettier from 'eslint-config-prettier'

export default [
  {
    ignores: ['**/node_modules/**', '**/dist/**', '**/.agents/**', 'server/src/prisma/generated/**'],
  },

  js.configs.recommended,

  {
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^(_|React$)' }],
    },
  },

  // Frontend (browser + React)
  {
    files: ['client/src/**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },

  // shadcn components export helpers alongside components by design
  {
    files: ['client/src/shared/components/ui/**/*.jsx'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },

  // Backend and config/scripts (Node)
  {
    files: [
      'server/**/*.js',
      'client/scripts/**/*.mjs',
      'scripts/**/*.mjs',
      '*.config.js',
      'client/*.config.js',
    ],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: globals.node },
  },

  // Turn off rules that clash with Prettier; keep last.
  prettier,
]
