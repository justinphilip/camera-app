import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { SPACING } from '../utils/typography';
import { COLORS } from '../utils/colors';
import { useSettings } from '../contexts/SettingsContext';
import { 
  SettingItem, 
  SettingsHeader, 
  VideoStorageSection, 
  SettingsLoadingScreen 
} from '../components/settings';
import { SettingsData, defaultSettings, SettingsScreenProps } from '../types/settings';

const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const { settings, updateSetting, isLoading } = useSettings();

  if (isLoading) {
    return <SettingsLoadingScreen />;
  }

  return (
    <View style={styles.container}>
      <SettingsHeader onBackPress={() => navigation.goBack()} />

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}
      >
        <SettingItem
          title="Theme"
          subtitle="Choose your preferred theme"
          options={[
            { label: 'System', value: 'system' },
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
          ]}
          currentValue={settings.theme}
          onSelect={(value) => updateSetting('theme', value)}
        />

        <SettingItem
          title="Video Resolution"
          subtitle="Choose video recording quality (Default: 720p)"
          options={[
            { label: '720p (Default)', value: '720p' },
            { label: '1080p', value: '1080p' },
            { label: '4K', value: '4K' },
            { label: 'Auto (Best)', value: 'auto' },
          ]}
          currentValue={settings.videoResolution}
          onSelect={(value) => updateSetting('videoResolution', value)}
        />

        <SettingItem
          title="Date Format"
          subtitle="How dates are displayed"
          options={[
            { label: 'DD/MM/YYYY', value: 'DD/MM/YYYY' },
            { label: 'MM/DD/YYYY', value: 'MM/DD/YYYY' },
            { label: 'YYYY-MM-DD', value: 'YYYY-MM-DD' },
          ]}
          currentValue={settings.dateFormat}
          onSelect={(value) => updateSetting('dateFormat', value)}
        />

        <SettingItem
          title="Time Format"
          subtitle="Choose between 12-hour (AM/PM) or 24-hour format"
          options={[
            { label: '24 Hour (14:30)', value: '24h' },
            { label: '12 Hour (2:30 PM)', value: '12h' },
          ]}
          currentValue={settings.timeFormat}
          onSelect={(value) => updateSetting('timeFormat', value)}
        />

        <SettingItem
          title="Timezone"
          subtitle="Display time in local timezone or UTC"
          options={[
            { label: 'Local Time', value: 'local' },
            { label: 'UTC Time', value: 'utc' },
          ]}
          currentValue={settings.timezone}
          onSelect={(value) => updateSetting('timezone', value)}
        />

        <SettingItem
          title="Location Tagging"
          subtitle="Include location information in videos"
          options={[
            { label: 'Enabled', value: true },
            { label: 'Disabled', value: false },
          ]}
          currentValue={settings.locationTagging}
          onSelect={(value) => updateSetting('locationTagging', value)}
        />

        <SettingItem
          title="Auto Cleanup"
          subtitle="Automatically delete videos older than 30 days"
          options={[
            { label: 'Enabled', value: true },
            { label: 'Disabled', value: false },
          ]}
          currentValue={settings.autoCleanup}
          onSelect={(value) => updateSetting('autoCleanup', value)}
        />

        <VideoStorageSection autoCleanupEnabled={settings.autoCleanup} />
      
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.black,
  },
  scrollViewContent: {
    paddingBottom: SPACING.xxl * 3,
  },
  scrollView: {
    flex: 1,
    padding: SPACING.xl,
  },
});

export default SettingsScreen;
