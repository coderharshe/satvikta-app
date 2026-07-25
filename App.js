import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  return (
    <>
      <WebView
        originWhitelist={['*']}
        source={require('./assets/app.html')}
        style={styles.webview}
      />
      <StatusBar style="auto" />
    </>
  );
}

const styles = StyleSheet.create({
  webview: {
    flex: 1,
  },
});
