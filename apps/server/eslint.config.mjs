// apps/server/eslint.config.mjs
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default tseslint.config(
  // 1. Base Configs
  eslint.configs.recommended,
  ...tseslint.configs.recommended, // Use 'recommended', NOT 'recommendedTypeChecked'
  prettier,

  // 2. Global Ignores
  {
    ignores: ['dist/**', 'node_modules/**', 'eslint.config.mjs'],
  },

  // 3. Server-Specific Rules
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // -------------------------------------------------------------
      // THE FIX: Disable the "Unsafe" family of rules
      // -------------------------------------------------------------
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',

      // -------------------------------------------------------------
      // BEST PRACTICE: Handle Floating Promises explicitly
      // -------------------------------------------------------------
      // This enforces "void bootstrap();" so you don't miss errors
      '@typescript-eslint/no-floating-promises': 'warn',

      // Allow implicit any for unused vars (standard DX preference)
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_' },
      ],

      // NestJS often requires 'any' for legacy libs or unknown inputs
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
);
