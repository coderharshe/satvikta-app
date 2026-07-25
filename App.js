import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, ActivityIndicator, Text } from 'react-native';
import { WebView } from 'react-native-webview';
import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system/legacy';

export default function App() {
  const [htmlContent, setHtmlContent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadHtmlAsset() {
      try {
        const asset = Asset.fromModule(require('./assets/app.html'));
        await asset.downloadAsync();
        
        const uri = asset.localUri || asset.uri;
        
        if (uri) {
          if (uri.startsWith('http')) {
            // Fetch content directly from Metro bundler if it's served over HTTP (dev server)
            const response = await fetch(uri);
            const content = await response.text();
            setHtmlContent(content);
          } else {
            // Read local file contents on the device (production/offline/Expo Go cache)
            const content = await FileSystem.readAsStringAsync(uri);
            setHtmlContent(content);
          }
        } else {
          throw new Error("Asset URI not found");
        }
      } catch (err) {
        console.error("Error loading HTML asset:", err);
        setError(err.message);
      }
    }
    loadHtmlAsset();
  }, []);

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to load app resources.</Text>
        <Text style={styles.errorSubtext}>{error}</Text>
      </View>
    );
  }

  if (!htmlContent) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#cdb4db" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{ html: htmlContent, baseUrl: 'https://satvikta.app' }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowFileAccess={true}
        allowUniversalAccessFromFileURLs={true}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f5f9',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#f8f5f9',
  },
  errorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3f3d56',
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#6c6a7f',
    textAlign: 'center',
  },
});
