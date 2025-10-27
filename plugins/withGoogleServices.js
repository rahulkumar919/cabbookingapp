const { createRunOncePlugin, withAppBuildGradle } = require('@expo/config-plugins');

module.exports = createRunOncePlugin(
  (config) => {
    return withAppBuildGradle(config, async (config) => {
      // Ensure Google Services plugin is applied
      if (!config.modResults.contents.includes("com.google.gms.google-services")) {
        config.modResults.contents = config.modResults.contents.replace(
          /apply plugin: 'com\.facebook\.react'/,
          `apply plugin: 'com.facebook.react'\napply plugin: 'com.google.gms.google-services'`
        );
      }
      // Add Firebase dependencies
      if (!config.modResults.contents.includes("com.google.firebase:firebase-bom")) {
        config.modResults.contents += `
dependencies {
    implementation platform('com.google.firebase:firebase-bom:33.1.2')
    implementation 'com.google.firebase:firebase-messaging'
}
`;
      }
      return config;
    });
  },
  'withGoogleServices',
  '1.0.0'
);