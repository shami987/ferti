const appJson = require('./app.json');

module.exports = ({ config }) => {
  const expo = appJson.expo || {};
  return {
    ...appJson,
    expo: {
      ...expo,
      scheme: expo.scheme || 'fertiterra',
      plugins: [
        ...(expo.plugins || []),
        '@react-native-community/datetimepicker',
      ],
      extra: {
        ...(expo.extra || {}),
      },
    },
  };
};
