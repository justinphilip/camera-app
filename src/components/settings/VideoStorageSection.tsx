import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { SPACING, DIMENSIONS, fontSizes, FONT_WEIGHTS, FONT_FAMILIES } from '../../utils/typography';
import { COLORS } from '../../utils/colors';
import { getVideoFolderInfo } from '../../utils/videoStorage';

interface VideoStorageSectionProps {
  autoCleanupEnabled: boolean;
}

export const VideoStorageSection: React.FC<VideoStorageSectionProps> = ({ autoCleanupEnabled }) => {
  const [folderInfo, setFolderInfo] = useState<any>(null);

  useEffect(() => {
    const loadFolderInfo = async () => {
      const info = await getVideoFolderInfo();
      setFolderInfo(info);
    };
    loadFolderInfo();
  }, []);

  return (
    <View style={styles.videoFolderSection}>
      <Text style={styles.videoFolderTitle}>Video Storage</Text>
      <Text style={styles.videoFolderSubtitle}>Videos are saved to: CameraApp_Videos folder</Text>
      {folderInfo && (
        <>
          <Text style={styles.videoFolderInfo}>
            {folderInfo.exists 
              ? `${folderInfo.videoCount} videos saved`
              : 'Folder will be created on first recording'
            }
          </Text>
          {folderInfo.exists && folderInfo.oldVideoCount > 0 && autoCleanupEnabled && (
            <Text style={styles.cleanupWarning}>
              {folderInfo.oldVideoCount} videos older than 30 days will be cleaned up
            </Text>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  videoFolderSection: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  videoFolderTitle: {
    fontSize: fontSizes.medium,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONT_FAMILIES.monospace,
    color: COLORS.text.white,
    marginBottom: SPACING.xs,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  videoFolderSubtitle: {
    fontSize: fontSizes.small,
    fontFamily: FONT_FAMILIES.monospace,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: SPACING.sm,
  },
  videoFolderInfo: {
    fontSize: fontSizes.small,
    fontFamily: FONT_FAMILIES.monospace,
    color: 'rgba(255, 255, 255, 0.7)',
    fontStyle: 'italic',
  },
  cleanupWarning: {
    fontSize: fontSizes.small,
    fontFamily: FONT_FAMILIES.monospace,
    color: 'rgba(255, 165, 0, 0.9)',
    fontStyle: 'italic',
    marginTop: SPACING.xs,
  },
});
