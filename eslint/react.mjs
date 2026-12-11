// @ts-check
// React projects.
import { defineConfig } from 'eslint/config'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import { ignores, core } from './internal/core.mjs'
import { prettier } from './internal/prettier.mjs'

const stack = [
  {
    // .js too: older React apps keep JSX in .js files
    files: ['**/*.{js,jsx,tsx}'],
    extends: [
      react.configs.flat.recommended,
      react.configs.flat['jsx-runtime'], // React 17+: no need to import React in every file
      reactHooks.configs.flat.recommended,
      jsxA11y.flatConfigs.recommended,
    ],
    settings: {
      react: { version: 'detect' },
    },
    rules: {
      'react/prop-types': 'off', // TypeScript types props; JS projects choose whether to use PropTypes
      'react/self-closing-comp': 'warn',
      'react/jsx-no-useless-fragment': 'warn',
    },
  },
]

// Project overrides go before prettier, which must stay last.
export const withOverrides = (overrides = []) => defineConfig(ignores, ...core, ...stack, ...overrides, prettier)

export default withOverrides()
