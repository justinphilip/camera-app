import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { FONT_WEIGHTS, FONT_FAMILIES, SPACING, DIMENSIONS, fontSizes } from '../utils/typography';
import { COLORS } from '../utils/colors';

interface TimerProps {
  seconds: number;
  formatTime: (seconds: number) => string;
}

const Timer: React.FC<TimerProps> = ({ seconds, formatTime }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{formatTime(seconds)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background.overlay,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.md,
    marginBottom: SPACING.xxl,
    borderRadius: DIMENSIONS.borderRadius.xxl,
  },
  text: {
    color: COLORS.text.white,
    fontSize: fontSizes.medium,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONT_FAMILIES.monospace,
  },
});

export default Timer;
