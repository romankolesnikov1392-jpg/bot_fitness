import tseslint from 'typescript-eslint';
import globals from 'globals';
import base from '../eslint.base.mjs';

export default tseslint.config(
  { ignores: ['dist/**', 'src/generated/**'] },
  ...base,
  {
    languageOptions: {
      globals: globals.node,
    },
  },
);
