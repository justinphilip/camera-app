import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { FONT_WEIGHTS, FONT_FAMILIES, SPACING, fontSizes } from '../utils/typography';
import { COLORS } from '../utils/colors';

const NoCameraDeviceError = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>No Camera Available</Text>
      <Text style={styles.description}>
        Your device doesn't have a camera or the camera is not accessible.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xxl,
    backgroundColor: COLORS.background.light,
  },
  title: {
    fontSize: fontSizes.extraBig,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONT_FAMILIES.monospace,
    marginBottom: SPACING.xl,
    textAlign: 'center',
    color: COLORS.text.primary,
  },
  description: {
    fontSize: fontSizes.medium,
    fontFamily: FONT_FAMILIES.monospace,
    textAlign: 'center',
    marginBottom: SPACING.huge,
    color: COLORS.text.secondary,
    lineHeight: SPACING.xxxl,
  },
});

export default NoCameraDeviceError;
