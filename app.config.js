const appJson = require('./app.json');

module.exports = ({ config }) => {
  const expo = appJson.expo || {};
  return {
    ...appJson,
    expo: {
      ...expo,
      scheme: expo.scheme || 'fertiterra',
      extra: {
        ...(expo.extra || {}),
      },
    },
  };
};
