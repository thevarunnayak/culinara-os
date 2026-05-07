module.exports = {
  extends: ['eslint:recommended', 'prettier'],

  plugins: ['import'],

  rules: {
    'no-unused-vars': 'warn',

    'no-console': [
      'warn',
      {
        allow: ['warn', 'error'],
      },
    ],

    'import/order': [
      'warn',
      {
        alphabetize: {
          order: 'asc',
          caseInsensitive: true,
        },
        'newlines-between': 'always',
      },
    ],
  },
};
