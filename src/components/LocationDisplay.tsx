import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import {
  FONT_WEIGHTS,
  FONT_FAMILIES,
  SPACING,
  DIMENSIONS,
  fontSizes,
} from '../utils/typography';
import { COLORS } from '../utils/colors';

interface LocationDisplayProps {
  location: { latitude: number; longitude: number } | null;
  recordingStartTime: Date | null;
  onRefresh?: () => void;
}

const LocationDisplay: React.FC<LocationDisplayProps> = ({
  location,
  recordingStartTime,
  onRefresh,
}) => {

  if (!location) {
    return null;
  }

  return (
    <TouchableOpacity style={styles.container} onPress={onRefresh}>
      <Text style={styles.text}>
        latitude: {location.latitude.toFixed(6)},
      </Text>
      <Text style={styles.text}>
        longitude: {location.longitude.toFixed(6)}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    paddingVertical: SPACING.sm,
    borderRadius: DIMENSIONS.borderRadius.lg,
  },
  text: {
    color: COLORS.text.white,
    fontSize: 16,
    fontWeight: FONT_WEIGHTS.semibold,
    fontFamily: FONT_FAMILIES.monospace,
    textAlign: 'left',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
  dateTime: {
    color: COLORS.text.white,
    fontSize: fontSizes.extraSmall,
    fontWeight: FONT_WEIGHTS.normal,
    fontFamily: FONT_FAMILIES.monospace,
    textAlign: 'center',
    marginTop: SPACING.xs,
    opacity: 0.9,
  },
});

export default LocationDisplay;
