const { getDefaultConfig } = require('expo/metro-config');

// Load Expo's default Metro configuration.
// We extend it instead of replacing it to keep compatibility with future Expo updates.
const config = getDefaultConfig(__dirname);

const { transformer, resolver } = config;

// Configure Metro to transform SVG files into React components.
config.transformer = {
  ...transformer,
  babelTransformerPath: require.resolve('react-native-svg-transformer/expo'),
};

// Tell Metro to treat SVG files as source code instead of static assets.
config.resolver = {
  ...resolver,

  // Remove SVG from the list of asset extensions.
  assetExts: resolver.assetExts.filter((ext) => ext !== 'svg'),

  // Add SVG to the list of source file extensions.
  sourceExts: [...resolver.sourceExts, 'svg'],
};

module.exports = config;