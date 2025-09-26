import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SPACING, fontSizes, FONT_WEIGHTS, FONT_FAMILIES } from '../../utils/typography';
import { COLORS } from '../../utils/colors';

interface SettingsHeaderProps {
  onBackPress: () => void;
}

export const SettingsHeader: React.FC<SettingsHeaderProps> = ({ onBackPress }) => {
  const insets = useSafeAreaInsets();

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#ffffff" />
      <View style={[styles.header, { paddingTop: insets.top + SPACING.xl }]}>
        <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.2)',
  },
  backButton: {
    marginRight: SPACING.lg,
  },
  backButtonText: {
    fontSize: fontSizes.medium,
    fontFamily: FONT_FAMILIES.monospace,
    color: COLORS.text.white,
    fontWeight: FONT_WEIGHTS.semibold,
  },
  headerTitle: {
    fontSize: fontSizes.big,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONT_FAMILIES.monospace,
    color: COLORS.text.white,
  },
});
