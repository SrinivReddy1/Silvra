const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const defaultConfig = getDefaultConfig(__dirname);
const {assetExts, sourceExts} = defaultConfig.resolver;

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */

const transformer = {
  babelTransformerPath: require.resolve('react-native-svg-transformer'),
};

const sourceFileExts = [
  ...sourceExts,
  'cjs',
  'mjs',
  'ios.ts',
  'ios.tsx',
  'android.ts',
  'android.tsx',
  'svg',
];

const config = {
  transformer,
  resolver: {
    assetExts: assetExts.filter(ext => ext !== 'svg'),
    sourceExts: sourceFileExts,
  },
};

module.exports = mergeConfig(defaultConfig, config);
