// https://docs.expo.dev/guides/using-eslint/
const expoConfig = require('eslint-config-expo/flat');
const { createTypeScriptImportResolver } = require('eslint-import-resolver-typescript');

module.exports = [
  ...expoConfig,
  {
    // Resolve the `@/*` path alias (see tsconfig.json) for eslint-plugin-import.
    // Uses the object-based resolver API to avoid name-based interface mismatches.
    settings: {
      'import/resolver-next': [
        createTypeScriptImportResolver({ alwaysTryTypes: true, project: './tsconfig.json' }),
      ],
    },
  },
  {
    ignores: ['dist/*', 'node_modules/*', '.expo/*'],
  },
];
