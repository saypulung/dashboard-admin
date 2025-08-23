module.exports = [
  {
    files: ['**/*.{js,ts,vue}'],
    ignores: ['node_modules/**'],
    languageOptions: {
      parser: require("vue-eslint-parser"),
      ecmaVersion: 2020,
      sourceType: 'module',
    },
    plugins: {
      vue: require('eslint-plugin-vue'),
      prettier: require('eslint-plugin-prettier'),
      '@typescript-eslint': require('@typescript-eslint/eslint-plugin'),
    },
    rules: {
      'vue/multi-word-component-names': 0,
      'prettier/prettier': 'warn',
      'no-unused-vars': 'warn',
      'no-console': 'warn',
      "indent": ["error", 2],
      "vue/max-attributes-per-line": ["error", {
        "singleline": 1,
        "multiline": 1
      }],
    },
  },
];
