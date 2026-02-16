const moduleResolver = [
  'module-resolver',
  {
    root: ['./src'],
    extensions: ['js', 'jsx', 'ts', 'tsx', 'cjs', 'mjs', 'json'],
    alias: {
      '@': './src',
    },
  },
];

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [moduleResolver]
};
