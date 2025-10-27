// plugins/withGoogleServices.js
const { createRunOncePlugin, withAppBuildGradle } = require('@expo/config-plugins');

const withGoogleServices = (config) => {
  return withAppBuildGradle(config, (config) => {
    let buildGradle = config.modResults.contents;

    // ✅ Add Google Services plugin if missing
    if (!buildGradle.includes("com.google.gms.google-services")) {
      buildGradle = buildGradle.replace(
        /apply plugin: 'com\.facebook\.react'/,
        `apply plugin: 'com.facebook.react'\napply plugin: 'com.google.gms.google-services'`
      );
    }

    // ✅ Add Firebase dependencies
    if (!buildGradle.includes("com.google.firebase:firebase-bom")) {
      buildGradle += `
dependencies {
    implementation platform('com.google.firebase:firebase-bom:33.1.2')
    implementation 'com.google.firebase:firebase-messaging'
}
`;
    }

    config.modResults.contents = buildGradle;
    return config;
  });
};

// ✅ Wrap it once
module.exports = createRunOncePlugin(withGoogleServices, 'withGoogleServices', '1.0.0');
