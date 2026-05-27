// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  ...(Array.isArray(expoConfig) ? expoConfig : [expoConfig]),
  {
    ignores: ['dist/*'],
    rules: {
      // Reanimated's useSharedValue API requires direct `.value` mutation
      // (e.g. `scale.value = withSpring(0.9)`), which trips this rule.
      'react-hooks/immutability': 'off',
    },
  },
]);
