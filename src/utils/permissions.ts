import { Platform, PermissionsAndroid, Alert } from 'react-native';
import Geolocation from '@react-native-community/geolocation';

export interface LocationPermissionResult {
  granted: boolean;
  location?: {
    latitude: number;
    longitude: number;
  };
}

export const requestLocationPermissionAtStartup = async (): Promise<LocationPermissionResult> => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission Required',
          message: 'This camera app would like to access your location to geotag videos with location information.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Deny',
          buttonPositive: 'Allow',
        }
      );
      
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        const location = await getCurrentLocationPromise();
        return { granted: true, location };
      } else {
        return { granted: false };
      }
    } catch (err) {
      return { granted: false };
    }
  } else {
    try {
      const location = await getCurrentLocationPromise();
      return { granted: true, location };
    } catch (error) {
      return { granted: false };
    }
  }
};

const getCurrentLocationPromise = (): Promise<{latitude: number, longitude: number}> => {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  });
};

export const showLocationPermissionInfo = () => {
  Alert.alert(
    'Location Services',
    'Location access was requested to enable geotagging of your videos. You can change this setting anytime in the app settings.',
    [{ text: 'OK' }]
  );
};
