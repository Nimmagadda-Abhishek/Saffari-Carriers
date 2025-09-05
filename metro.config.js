const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

// Get the project root
const projectRoot = __dirname;

const config = getDefaultConfig(projectRoot, { isCSSEnabled: true });

// Monorepo setup
const workspaceRoot = path.resolve(projectRoot);
config.watchFolders = [workspaceRoot];

config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// Aliases for paths
const alias = {
  '@': path.resolve(projectRoot),
};

config.resolver.alias = alias;

module.exports = config;
