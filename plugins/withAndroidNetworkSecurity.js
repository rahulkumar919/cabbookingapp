const { withAndroidManifest } = require('@expo/config-plugins');

module.exports = function withAndroidNetworkSecurity(config) {
  return withAndroidManifest(config, async (config) => {
    const androidManifest = config.modResults;
    const mainApplication = androidManifest.manifest.application[0];

    // Add network security config
    mainApplication.$['android:usesCleartextTraffic'] = 'false';
    mainApplication.$['android:networkSecurityConfig'] = '@xml/network_security_config';

    return config;
  });
};
