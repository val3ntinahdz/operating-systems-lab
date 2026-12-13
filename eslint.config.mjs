import { defineConfig, globalIgnores } from 'eslint/config';
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      // Layers depend in one direction only: content -> sim -> scenes -> ui (see docs/adr/0001).
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            {
              target: './src/content',
              from: ['./src/sim', './src/scenes', './src/ui', './src/app'],
            },
            { target: './src/sim', from: ['./src/scenes', './src/ui', './src/app'] },
            { target: './src/scenes', from: ['./src/ui', './src/app'] },
            { target: './src/ui', from: ['./src/app'] },
          ],
        },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  prettier,
  globalIgnores(['.next/**', 'out/**', 'coverage/**', 'next-env.d.ts']),
]);
