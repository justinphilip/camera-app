import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { FONT_WEIGHTS, FONT_FAMILIES, SPACING, DIMENSIONS, fontSizes } from '../utils/typography';
import { COLORS } from '../utils/colors';

const RecordingIndicator = () => {
  return (
    <View style={styles.container}>
      <View style={styles.dot} />
      <Text style={styles.text}>REC</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: DIMENSIONS.recordButton,
    left: SPACING.xxl,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background.recordingOverlay,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: DIMENSIONS.borderRadius.lg,
  },
  dot: {
    width: DIMENSIONS.dot,
    height: DIMENSIONS.dot,
    borderRadius: DIMENSIONS.borderRadius.sm,
    backgroundColor: COLORS.text.white,
    marginRight: SPACING.sm,
  },
  text: {
    color: COLORS.text.white,
    fontSize: fontSizes.small,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONT_FAMILIES.monospace,
  },
});

export default RecordingIndicator;
