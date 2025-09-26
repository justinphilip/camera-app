import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { SPACING, DIMENSIONS, fontSizes, FONT_WEIGHTS, FONT_FAMILIES } from '../../utils/typography';
import { COLORS } from '../../utils/colors';

interface SettingItemProps {
  title: string;
  subtitle?: string;
  options: { label: string; value: any }[];
  currentValue: any;
  onSelect: (value: any) => void;
}

export const SettingItem: React.FC<SettingItemProps> = ({
  title,
  subtitle,
  options,
  currentValue,
  onSelect,
}) => {
  return (
    <View style={styles.settingItem}>
      <View style={styles.settingHeader}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.optionButton,
              currentValue === option.value && styles.optionButtonSelected,
            ]}
            onPress={() => onSelect(option.value)}
          >
            <Text
              style={[
                styles.optionText,
                currentValue === option.value && styles.optionTextSelected,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  settingItem: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingHeader: {
    marginBottom: SPACING.lg,
  },
  settingTitle: {
    fontSize: fontSizes.medium,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONT_FAMILIES.monospace,
    color: COLORS.text.white,
    marginBottom: SPACING.xs,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  settingSubtitle: {
    fontSize: fontSizes.small,
    fontFamily: FONT_FAMILIES.monospace,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  optionButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: DIMENSIONS.borderRadius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  optionButtonSelected: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderColor: COLORS.text.white,
  },
  optionText: {
    fontSize: fontSizes.small,
    fontFamily: FONT_FAMILIES.monospace,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: FONT_WEIGHTS.semibold,
  },
  optionTextSelected: {
    color: COLORS.background.black,
  },
});
