import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import AdBanner from '../src/components/AdBanner';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'Roboto-Regular': require('../../assets/fonts/Roboto-Regular.ttf'),
  });

  React.useEffect(() => {
    SplashScreen.preventAutoHideAsync().catch(() => {});
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <View style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <StatusBar barStyle="light-content" backgroundColor="#0f0f1a" />
        </SafeAreaView>
      </View>
      {/* Ad Banner at bottom */}
      <View style={styles.adContainer}>
        <AdBanner />
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0f0f1a',
  },
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#0f0f1a',
  },
  adContainer: {
    backgroundColor: '#1a1a2e',
    borderTopWidth: 1,
    borderTopColor: '#3a3a4e',
  },
});
