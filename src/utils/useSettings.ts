import { SettingsData } from '../types/settings';

export const getVideoResolutionConfig = (resolution: string) => {
  switch (resolution) {
    case '720p':
      return {
        width: 1280,
        height: 720,
        bitRate: 5000000,
        label: '720p HD',
        videoResolution: { width: 1280, height: 720 } as const,
      };
    case '1080p':
      return {
        width: 1920,
        height: 1080,
        bitRate: 10000000,
        label: '1080p FHD',
        videoResolution: { width: 1920, height: 1080 } as const,
      };
    case '4K':
      return {
        width: 3840,
        height: 2160,
        bitRate: 30000000,
        label: '4K UHD',
        videoResolution: { width: 3840, height: 2160 } as const,
      };
    default:
      return {
        width: undefined,
        height: undefined,
        bitRate: undefined,
        label: 'Auto',
        videoResolution: undefined,
      };
  }
};

export const formatDateWithSettings = (date: Date, settings: SettingsData): string => {
  const targetDate = getDateInTimezone(date, settings.timezone);
  
  const day = String(targetDate.getDate()).padStart(2, '0');
  const month = String(targetDate.getMonth() + 1).padStart(2, '0');
  const year = targetDate.getFullYear();

  switch (settings.dateFormat) {
    case 'MM/DD/YYYY':
      return `${month}/${day}/${year}`;
    case 'YYYY-MM-DD':
      return `${year}-${month}-${day}`;
    default:
      return `${day}/${month}/${year}`;
  }
};

export const formatTimeWithSettings = (date: Date, settings: SettingsData): string => {
  const targetDate = getDateInTimezone(date, settings.timezone);
  
  if (settings.timeFormat === '12h') {
    return targetDate.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  } else {
    return targetDate.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  }
};

const getDateInTimezone = (date: Date, timezone: 'local' | 'utc'): Date => {
  if (timezone === 'utc') {
    return new Date(date.getTime() + (date.getTimezoneOffset() * 60000));
  } else {
    return date;
  }
};

export const getTimezoneDisplayInfo = (timezone: 'local' | 'utc'): string => {
  if (timezone === 'utc') {
    return 'UTC';
  } else {
    const date = new Date();
    const timeZoneOffset = -date.getTimezoneOffset() / 60;
    const sign = timeZoneOffset >= 0 ? '+' : '-';
    const absOffset = Math.abs(timeZoneOffset);
    return `UTC${sign}${absOffset.toString().padStart(2, '0')}`;
  }
};
