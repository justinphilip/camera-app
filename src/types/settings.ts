export interface SettingsData {
  theme: 'system' | 'light' | 'dark';
  defaultMode: 'video';
  videoResolution: '720p' | '1080p' | '4K' | 'auto';
  dateFormat: 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD';
  timeFormat: '12h' | '24h';
  timezone: 'local' | 'utc';
  locationTagging: boolean;
  autoCleanup: boolean;
}

export const defaultSettings: SettingsData = {
  theme: 'system',
  defaultMode: 'video',
  videoResolution: '720p',
  dateFormat: 'DD/MM/YYYY',
  timeFormat: '24h',
  timezone: 'local',
  locationTagging: true,
  autoCleanup: true,
};

export interface SettingsScreenProps {
  navigation: any;
}
