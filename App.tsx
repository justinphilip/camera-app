import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, Text, StyleSheet } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { requestLocationPermissionAtStartup, showLocationPermissionInfo } from './src/utils/permissions';
import { COLORS } from './src/utils/colors';
import { FONT_FAMILIES, fontSizes, FONT_WEIGHTS } from './src/utils/typography';
import { SettingsProvider } from './src/contexts/SettingsContext';
import { performStartupCleanup } from './src/utils/videoStorage';

function App() {
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        const locationResult = await requestLocationPermissionAtStartup();
        
        if (locationResult.granted) {
          showLocationPermissionInfo();
        }

        performStartupCleanup().catch(() => {});
        
        await new Promise<void>(resolve => setTimeout(() => resolve(), 1000));
        
      } catch (error) {
      } finally {
        setIsInitializing(false);
      }
    };

    initializeApp();
  }, []);

  if (isInitializing) {
    return (
      <SafeAreaProvider>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Initializing Camera App...</Text>
          <Text style={styles.loadingSubtext}>Setting up permissions</Text>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </SettingsProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background.black,
  },
  loadingText: {
    fontSize: fontSizes.big,
    fontFamily: FONT_FAMILIES.monospace,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.white,
    marginBottom: 8,
  },
  loadingSubtext: {
    fontSize: fontSizes.medium,
    fontFamily: FONT_FAMILIES.monospace,
    color: COLORS.text.white,
    opacity: 0.7,
  },
});

export default App;