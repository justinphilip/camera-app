import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { fontSizes, FONT_FAMILIES } from '../../utils/typography';
import { COLORS } from '../../utils/colors';

export const SettingsLoadingScreen: React.FC = () => {
  return (
    <View style={styles.loadingContainer}>
      <Text style={styles.loadingText}>Loading settings...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background.black,
  },
  loadingText: {
    fontSize: fontSizes.medium,
    fontFamily: FONT_FAMILIES.monospace,
    color: COLORS.text.white,
  },
});
