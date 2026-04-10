const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

const libraryPath = path.resolve(__dirname, '../libreriagrafico');

const config = {
  watchFolders: [libraryPath],
  resolver: {
    extraNodeModules: new Proxy(
      {},
      {
        get: (target, name) => {
          return path.resolve(__dirname, 'node_modules', name.toString());
        },
      }
    ),
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);