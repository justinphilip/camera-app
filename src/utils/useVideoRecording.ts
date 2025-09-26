import { useRef, useState, useEffect, useCallback } from 'react';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
import { Camera } from 'react-native-vision-camera';
import Geolocation from '@react-native-community/geolocation';
import { getVideoResolutionConfig } from './useSettings';
import { useSettings } from '../contexts/SettingsContext';
import { saveVideoToCustomFolder } from './videoStorage';

export const useVideoRecording = () => {
  const camera = useRef<Camera>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasAudioPermission, setHasAudioPermission] = useState(false);
  const [recordingCount, setRecordingCount] = useState(0);
  const [location, setLocation] = useState<{latitude: number, longitude: number} | null>(null);
  const [recordingStartTime, setRecordingStartTime] = useState<Date | null>(null);
  const timerRef = useRef<any>(null);
  const { settings } = useSettings();

  const getCurrentLocation = useCallback(() => {
    if (!settings.locationTagging) {
      setLocation(null);
      return;
    }

    Geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        setLocation(null);
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  }, [settings.locationTagging]);

  useEffect(() => {
    requestAudioPermission();
  }, []);

  useEffect(() => {
    if (!settings.locationTagging) {
      setLocation(null);
    } else {
      getCurrentLocation();
    }
  }, [settings.locationTagging, getCurrentLocation]);

  const requestAudioPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO
        );
        setHasAudioPermission(granted === PermissionsAndroid.RESULTS.GRANTED);
      } catch (err) {
        setHasAudioPermission(false);
      }
    } else {
      setHasAudioPermission(true);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = () => {
    setRecordingTime(0);
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRecordingTime(0);
  };

  const saveVideoToFolder = async (videoPath: string) => {
    try {
      const result = await saveVideoToCustomFolder(videoPath, settings.autoCleanup);
      
      if (result.success) {
        Alert.alert(
          'Success', 
          `Video saved successfully!\nLocation: CameraApp_Videos folder`,
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert(
          'Error', 
          result.error || 'Failed to save video to custom folder',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to save video');
    }
  };

  const startRecording = () => {
    if (camera.current) {
      const currentTime = new Date();
      const resolutionConfig = getVideoResolutionConfig(settings.videoResolution);
      
      setIsRecording(true);
      setRecordingCount(prev => prev + 1);
      setRecordingStartTime(currentTime);
      startTimer();
      
      const recordingOptions: any = {
        onRecordingFinished: (video: any) => {
          setIsRecording(false);
          setRecordingStartTime(null);
          stopTimer();
          saveVideoToFolder(video.path);
        },
        onRecordingError: (error: any) => {
          setIsRecording(false);
          setRecordingStartTime(null);
          stopTimer();
          Alert.alert('Error', 'Failed to record video');
        }
      };

      if (resolutionConfig.bitRate) {
        recordingOptions.videoBitRate = resolutionConfig.bitRate;
      }
      
      if (resolutionConfig.width && resolutionConfig.height) {
        recordingOptions.videoCodec = 'h264';
      }

      camera.current.startRecording(recordingOptions);
    }
  };

  const stopRecording = async () => {
    if (camera.current && isRecording) {
      await camera.current.stopRecording();
    }
  };

  return {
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
    refreshLocation: getCurrentLocation,
  };
};
