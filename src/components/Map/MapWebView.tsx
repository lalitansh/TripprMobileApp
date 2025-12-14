import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const lat = 28.6139;
const lng = 77.2090;

const MapWebView = ({latitude, longitude}) => {

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <body style="margin:0">
        <iframe
          width="100%"
          height="600"
          frameborder="0"
          style="border:0"
          src="https://maps.google.com/maps?q=${latitude || lat},${longitude || lng}&hl=en&z=14&output=embed"
          allowfullscreen>
        </iframe>
      </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{ html: htmlContent }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  webview: { flex: 1, height: 200, width: '100%', alignSelf: 'center' },
});

export default MapWebView;
