import { configApp } from '@adonisjs/eslint-config'
import { vue } from '@adonisjs/eslint-config/vue'

export default configApp(
  ...vue,
  {
    files: ['**/*.ts', '**/*.vue'],
    ignores: ['.adonisjs/**'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'error',
    },
  },
  {
    files: ['inertia/**'],
    rules: {
      '@unicorn/filename-case': 'off',
      'vue/require-default-prop': 'off',
      'vue/component-api-style': 'off',
    },
  },
  {
    rules: {
      '@adonisjs/no-backend-import-in-frontend': [
        'error',
        {
          allowed: ['#shared/**'],
        },
      ],
    },
  }
)
