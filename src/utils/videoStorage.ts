import { Platform, PermissionsAndroid, Alert } from 'react-native';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import RNFS from 'react-native-fs';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface VideoSaveResult {
  success: boolean;
  path?: string;
  error?: string;
}

const FOLDER_NAME = 'CameraApp_Videos';

const getVideoFolderPath = (): string => {
  if (Platform.OS === 'android') {
    return `${RNFS.ExternalStorageDirectoryPath}/DCIM/${FOLDER_NAME}`;
  } else {
    return `${RNFS.DocumentDirectoryPath}/${FOLDER_NAME}`;
  }
};

const requestStoragePermission = async (): Promise<boolean> => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'Storage Permission',
          message: 'This app needs access to storage to save videos in a custom folder.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      return false;
    }
  }
  return true;
};

const createVideoFolder = async (): Promise<boolean> => {
  try {
    const folderPath = getVideoFolderPath();
    const folderExists = await RNFS.exists(folderPath);
    
    if (!folderExists) {
      await RNFS.mkdir(folderPath);
    }
    
    return true;
  } catch (error) {
    return false;
  }
};

const generateVideoFileName = (): string => {
  const now = new Date();
  const timestamp = now.toISOString().replace(/[:.]/g, '-').slice(0, -5);
  return `video_${timestamp}.mp4`;
};

export const saveVideoToCustomFolder = async (videoPath: string, autoCleanupEnabled: boolean = true): Promise<VideoSaveResult> => {
  try {
    const hasStoragePermission = await requestStoragePermission();
    if (!hasStoragePermission) {
      return {
        success: false,
        error: 'Storage permission denied'
      };
    }

    const folderCreated = await createVideoFolder();
    if (!folderCreated) {
      return {
        success: false,
        error: 'Failed to create video folder'
      };
    }

    if (autoCleanupEnabled) {
      cleanupOldVideos().catch(() => {});
    }

    const folderPath = getVideoFolderPath();
    const fileName = generateVideoFileName();
    const destinationPath = `${folderPath}/${fileName}`;

    await RNFS.copyFile(videoPath, destinationPath);

    try {
      await CameraRoll.save(`file://${destinationPath}`, {
        type: 'video',
        album: FOLDER_NAME,
      });
    } catch (cameraRollError) {
      await CameraRoll.save(`file://${destinationPath}`, {
        type: 'video',
      });
    }

    return {
      success: true,
      path: destinationPath
    };

  } catch (error) {
    return {
      success: false,
      error: 'Failed to save video'
    };
  }
};

const CLEANUP_DAYS = 30;
const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

export const cleanupOldVideos = async (): Promise<{
  deletedCount: number;
  errors: string[];
}> => {
  const folderPath = getVideoFolderPath();
  const folderExists = await RNFS.exists(folderPath);
  
  if (!folderExists) {
    return { deletedCount: 0, errors: [] };
  }

  try {
    const files = await RNFS.readDir(folderPath);
    const videoFiles = files.filter(file => file.name.endsWith('.mp4'));
    const cutoffDate = new Date(Date.now() - (CLEANUP_DAYS * MILLISECONDS_PER_DAY));
    
    let deletedCount = 0;
    const errors: string[] = [];

    for (const file of videoFiles) {
      try {
        const fileStats = await RNFS.stat(file.path);
        const fileDate = new Date(fileStats.mtime);
        
        if (fileDate < cutoffDate) {
          await RNFS.unlink(file.path);
          deletedCount++;
        }
      } catch (error) {
        errors.push(`Failed to process ${file.name}`);
      }
    }

    return { deletedCount, errors };
  } catch (error) {
    return { deletedCount: 0, errors: ['Failed to read video folder'] };
  }
};

export const performStartupCleanup = async (): Promise<void> => {
  try {
    const savedSettings = await AsyncStorage.getItem('cameraSettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      if (settings.autoCleanup) {
        await cleanupOldVideos();
      }
    }
  } catch (error) {
  }
};

export const getVideoFolderInfo = async () => {
  const folderPath = getVideoFolderPath();
  const folderExists = await RNFS.exists(folderPath);
  
  if (!folderExists) {
    return {
      exists: false,
      path: folderPath,
      videoCount: 0,
      oldVideoCount: 0
    };
  }

  try {
    const files = await RNFS.readDir(folderPath);
    const videoFiles = files.filter(file => file.name.endsWith('.mp4'));
    const cutoffDate = new Date(Date.now() - (CLEANUP_DAYS * MILLISECONDS_PER_DAY));
    
    let oldVideoCount = 0;
    
    for (const file of videoFiles) {
      try {
        const fileStats = await RNFS.stat(file.path);
        const fileDate = new Date(fileStats.mtime);
        
        if (fileDate < cutoffDate) {
          oldVideoCount++;
        }
      } catch (error) {
      }
    }
    
    return {
      exists: true,
      path: folderPath,
      videoCount: videoFiles.length,
      oldVideoCount
    };
  } catch (error) {
    return {
      exists: true,
      path: folderPath,
      videoCount: 0,
      oldVideoCount: 0
    };
  }
};
