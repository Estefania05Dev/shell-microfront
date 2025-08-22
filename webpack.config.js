const { withModuleFederationPlugin, shareAll } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'customerApp',
  filename: 'remoteEntry.js',
  exposes: {
    './CustomerListComponent': './src/app/customer/customer-list/customer-list.component.ts',
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },
});