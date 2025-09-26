import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import {
  FONT_WEIGHTS,
  FONT_FAMILIES,
  SPACING,
  DIMENSIONS,
} from '../utils/typography';
import { COLORS } from '../utils/colors';
import { formatDateWithSettings, formatTimeWithSettings, getTimezoneDisplayInfo } from '../utils/useSettings';
import { SettingsData } from '../types/settings';
import LocationDisplay from './LocationDisplay';

interface DateTimeOverlayProps {
  isVisible?: boolean;
  location: { latitude: number; longitude: number } | null;
  refreshLocation: () => void;
  settings: SettingsData;
}

const DateTimeOverlay: React.FC<DateTimeOverlayProps> = ({
  isVisible = true,
  location,
  refreshLocation,
  settings,
}) => {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [address, setAddress] = useState<string>('Getting address...');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setCurrentDateTime(new Date());
  }, [settings.timezone, settings.timeFormat, settings.dateFormat]);

  useEffect(() => {
    if (location) {
      fetchAddress(location.latitude, location.longitude);
    } else if (settings.locationTagging) {
      setAddress('Getting location...');
    } else {
      setAddress('Location disabled');
    }
  }, [location, settings.locationTagging]);

  const fetchAddress = async (latitude: number, longitude: number) => {
    try {
      setAddress('Getting address...');
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
      );
      const data = await response.json();
      
      if (data && data.locality && data.countryName) {
        const addressString = `${data.locality}, ${data.countryName}`;
        setAddress(addressString);
      } else if (data && data.city && data.countryName) {
        const addressString = `${data.city}, ${data.countryName}`;
        setAddress(addressString);
      } else {
        setAddress('Address not found');
      }
    } catch (error) {
      setAddress('Address unavailable');
    }
  };

  const formatDate = (date: Date) => formatDateWithSettings(date, settings);
  const formatTime = (date: Date) => formatTimeWithSettings(date, settings);
  const timezoneInfo = getTimezoneDisplayInfo(settings.timezone);

  return (
    <View style={styles.container}>
      <View style={styles.overlay}>
        <Text style={styles.addressText}>{address}</Text>

        <View style={styles.dateTimeContainer}>
          <Text style={styles.dateText}>{formatDate(currentDateTime)},</Text>
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>{formatTime(currentDateTime)}</Text>
          </View>
        </View>


        {location && (
          <LocationDisplay
            location={location}
            recordingStartTime={null}
            onRefresh={refreshLocation}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.huge,
    borderRadius: DIMENSIONS.borderRadius.lg,
    alignItems: 'flex-start',
    width: '100%',
  },
  dateTimeContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '100%',
    gap: SPACING.xs,
  },
  timeContainer: {
    alignItems: 'flex-start',
  },
  dateText: {
    color: COLORS.text.white,
    fontSize: 16,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONT_FAMILIES.monospace,
    textAlign: 'left',
    letterSpacing: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  timeText: {
    color: COLORS.text.white,
    fontSize: 16,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONT_FAMILIES.monospace,
    textAlign: 'left',
    letterSpacing: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  timezoneText: {
    color: COLORS.text.white,
    fontSize: 12,
    fontWeight: FONT_WEIGHTS.semibold,
    fontFamily: FONT_FAMILIES.monospace,
    textAlign: 'right',
    letterSpacing: 1,
    opacity: 0.8,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  addressText: {
    color: COLORS.text.white,
    fontSize: 16,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONT_FAMILIES.monospace,
    textAlign: 'left',
    marginBottom: SPACING.sm,
    letterSpacing: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});

export default DateTimeOverlay;
