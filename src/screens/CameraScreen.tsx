import React, { useEffect } from 'react';
import { StyleSheet, View, Text, Dimensions, TouchableOpacity, StatusBar } from 'react-native';
import { Camera, useCameraDevice, useCameraPermission, useCameraFormat } from 'react-native-vision-camera';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SPACING, DIMENSIONS, fontSizes, FONT_WEIGHTS, normalizeFont, FONT_FAMILIES } from '../utils/typography';
import { COLORS } from '../utils/colors';
import { useVideoRecording } from '../utils/useVideoRecording';
import { getVideoResolutionConfig } from '../utils/useSettings';
import { useSettings } from '../contexts/SettingsContext';
import PermissionsPage from '../components/PermissionsPage';
import NoCameraDeviceError from '../components/NoCameraDeviceError';
import RecordingControls from '../components/RecordingControls';
import RecordingIndicator from '../components/RecordingIndicator';
import LocationDisplay from '../components/LocationDisplay';
import DateTimeOverlay from '../components/DateTimeOverlay';

const { width, height } = Dimensions.get('window');
const SCREEN_WIDTH = width;
const SCREEN_HEIGHT = height;

interface CameraScreenProps {
  navigation: any;
}

function CameraScreen({ navigation }: CameraScreenProps) {
  const device = useCameraDevice('back');
  const { hasPermission } = useCameraPermission();
  const { settings, updateSetting } = useSettings();
  const insets = useSafeAreaInsets();
  
  const currentResolutionConfig = getVideoResolutionConfig(settings.videoResolution);
  
  const formatOptions = currentResolutionConfig.videoResolution 
    ? [{ videoResolution: currentResolutionConfig.videoResolution }]
    : [];
  
  const format = useCameraFormat(device, formatOptions);

  useEffect(() => {
  }, [format, settings.videoResolution]);

  const {
    camera,
    isRecording,
    recordingTime,
    hasAudioPermission,
    recordingCount,
    location,
    recordingStartTime,
    formatTime,
    startRecording,
    stopRecording,
    refreshLocation,
  } = useVideoRecording();

  const cycleResolution = async () => {
    const resolutions = ['720p', '1080p', '4K', 'auto'];
    const currentIndex = resolutions.indexOf(settings.videoResolution);
    const nextIndex = (currentIndex + 1) % resolutions.length;
    await updateSetting('videoResolution', resolutions[nextIndex] as any);
  };

  const toggleLocationTagging = async () => {
    await updateSetting('locationTagging', !settings.locationTagging);
  };

  if (!hasPermission) return <PermissionsPage />;
  if (device == null) return <NoCameraDeviceError />;
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={styles.cameraSection}>
        <Camera
          key={`camera-${settings.videoResolution}`}
          ref={camera}
          style={styles.camera}
          device={device}
          format={format}
          video={true}
          audio={hasAudioPermission}
          isActive={true}
        />
        
        {isRecording && (
          <View style={[styles.recordingIndicatorContainer, { }]}>
            <RecordingIndicator />
          </View>
        )}

        <View style={styles.topRightControls}>
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => navigation.navigate('Settings')}
            disabled={isRecording}
          >
            <Text style={styles.settingsButtonText}>Settings</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.topRightControls, {top: SPACING.xxxl *5}]}>
             <TouchableOpacity
             style={styles.resolutionButton}
             onPress={cycleResolution}
             disabled={isRecording}
           >
             <Text style={styles.resolutionButtonText}>
               {currentResolutionConfig.label}
             </Text>
           </TouchableOpacity>
         </View>
        
        <View style={[styles.recordButtonContainer, { bottom: SCREEN_HEIGHT / 5 + insets.bottom }]}>
          <RecordingControls
            isRecording={isRecording}
            recordingTime={recordingTime}
            formatTime={formatTime}
            onStartRecording={startRecording}
            onStopRecording={stopRecording}
          />
        </View>

        <TouchableOpacity 
          style={[
            styles.locationBadge,
            { 
              backgroundColor: settings.locationTagging ? 'rgba(0, 200, 0, 0.8)' : 'rgba(200, 0, 0, 0.8)',
              bottom: SCREEN_HEIGHT / 4 + insets.bottom
            }
          ]}
          onPress={toggleLocationTagging}
          disabled={isRecording}
        >
          <Text style={styles.locationBadgeText}>
           {settings.locationTagging ? 'Location ON' : 'Location OFF'}
          </Text>
        </TouchableOpacity>
        
        <View style={styles.overlayBelowButton}>
          <DateTimeOverlay 
            location={settings.locationTagging ? location : null} 
            refreshLocation={refreshLocation}
            settings={settings}
          />
        </View>
      </View>
      
      <View style={styles.optionsSection} />
    </View>
  );
}

export default CameraScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  cameraSection: {
    height: '100%',
    position: 'relative',
  },
  camera: {
    flex: 1,
  },
  optionsSection: {
    height: '30%',
    backgroundColor: COLORS.background.black,
    padding: SPACING.xl,
  },
  optionsTitle: {
    fontSize: fontSizes.big,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONT_FAMILIES.monospace,
    marginBottom: SPACING.xl,
    color: COLORS.text.primary,
  },
  optionItem: {
    marginBottom: SPACING.lg,
    padding: SPACING.md,
    backgroundColor: COLORS.text.white,
    borderRadius: DIMENSIONS.borderRadius.md,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  optionLabel: {
    fontSize: fontSizes.normal,
    color: COLORS.text.secondary,
    fontWeight: FONT_WEIGHTS.semibold,
    fontFamily: FONT_FAMILIES.monospace,
  },
  locationText: {
    fontSize: fontSizes.small,
    color: COLORS.text.primary,
    marginTop: SPACING.xs,
    fontFamily: FONT_FAMILIES.monospace,
  },
  overlayBelowButton: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  recordButtonContainer: {
    position: 'absolute',
    bottom: SCREEN_HEIGHT / 4.5,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordingIndicatorContainer: {
    position: 'absolute',
    zIndex: 1000,
  },
  topRightControls: {
    position: 'absolute',
    right: SPACING.sm,
    zIndex: 1000,
    gap: SPACING.sm,
  },
  settingsButton: {
    marginTop: SPACING.xxxl * 2.5,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 44,
    minHeight: 44,
  },
  settingsButtonText: {
    fontSize: normalizeFont(16),
    fontWeight: FONT_WEIGHTS.semibold,
    fontFamily: FONT_FAMILIES.monospace,
    color: COLORS.text.white,
  },
  resolutionButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: DIMENSIONS.borderRadius.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resolutionButtonText: {
    color: COLORS.text.white,
    fontSize: fontSizes.small,
    fontWeight: FONT_WEIGHTS.semibold,
    fontFamily: FONT_FAMILIES.monospace,
  },
   locationBadge: {
     position: 'absolute',
     right: SPACING.xl,
     zIndex: 1000,
     paddingHorizontal: SPACING.sm,
     paddingVertical: SPACING.xs,
     borderRadius: DIMENSIONS.borderRadius.md,
     alignItems: 'center',
     justifyContent: 'center',
   },
  locationBadgeText: {
    color: COLORS.text.white,
    fontSize: normalizeFont(10),
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONT_FAMILIES.monospace,
  },
});
