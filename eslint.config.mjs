import jsLint from '@eslint/js';
import configPrettier from 'eslint-config-prettier';
import perfectionist from 'eslint-plugin-perfectionist';
import globals from 'globals';
import tsLint from 'typescript-eslint';

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    ignores: [
      '**/.git/',
      '**/.husky/',
      '**/.idea/',
      '**/.claude/',
      '**/.serena/',
      '**/claudedocs/',
      '**/dist/',
      '**/node_modules/',
      '**/logs/',
      '**/backups/',
      '**/volumes/',
      '**/pnpm-lock.yaml',
    ],
  },

  jsLint.configs.recommended,
  ...tsLint.configs.recommended,
  perfectionist.configs['recommended-natural'],
  configPrettier,

  {
    files: ['**/*.{cjs,cts,mjs,mts,js,ts}'],

    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        parser: tsLint.parser,
        sourceType: 'script',
      },
    },

    rules: {
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-require-imports': 'off',

      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],

      'eol-last': ['error', 'always'],

      'no-console': [
        'warn',
        {
          allow: ['error', 'info'],
        },
      ],
    },
  },
];
