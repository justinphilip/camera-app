import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert } from 'react-native';
import { useCameraPermission } from 'react-native-vision-camera';
import { FONT_WEIGHTS, FONT_FAMILIES, SPACING, DIMENSIONS, fontSizes } from '../utils/typography';
import { COLORS } from '../utils/colors';

const PermissionsPage = () => {
  const { requestPermission } = useCameraPermission();

  const handleRequestPermission = async () => {
    try {
      const permission = await requestPermission();
      if (!permission) {
        Alert.alert('Camera permission is required to use this feature. Please enable it in your device settings.');
      }
    } catch (error) {
      Alert.alert('Failed to request camera permission');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Camera Permission Required</Text>
      <Text style={styles.description}>
        This app needs access to your camera to capture photos and videos.
      </Text>
      <TouchableOpacity style={styles.button} onPress={handleRequestPermission}>
        <Text style={styles.buttonText}>Grant Permission</Text>
      </TouchableOpacity>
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
  button: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.huge,
    paddingVertical: SPACING.xl,
    borderRadius: DIMENSIONS.borderRadius.md,
  },
  buttonText: {
    color: COLORS.text.white,
    fontSize: fontSizes.medium,
    fontWeight: FONT_WEIGHTS.semibold,
    fontFamily: FONT_FAMILIES.monospace,
  },
});

export default PermissionsPage;
