import antfu from '@antfu/eslint-config';

export default antfu({
  ignores: ['data/**', 'dist/**', 'node_modules/**', 'bun.lock'],
  stylistic: {
    indent: 2,
    quotes: 'single',
    semi: true,
  },
  typescript: {
    tsconfigPath: './tsconfig.json',
    strict: true,
  },
  prettier: true,
  jsonc: true,
  toml: true,
  yaml: true,

  plugins: {

  },

  rules: {
    'no-console': 'off',
    'unused-imports/no-unused-imports': 'warn',
  },
});
