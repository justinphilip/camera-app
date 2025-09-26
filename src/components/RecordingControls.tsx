import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { SPACING, DIMENSIONS } from '../utils/typography';
import { COLORS } from '../utils/colors';
import Timer from './Timer';

interface RecordingControlsProps {
  isRecording: boolean;
  recordingTime: number;
  formatTime: (seconds: number) => string;
  onStartRecording: () => void;
  onStopRecording: () => void;
}

const RecordingControls: React.FC<RecordingControlsProps> = ({
  isRecording,
  recordingTime,
  formatTime,
  onStartRecording,
  onStopRecording,
}) => {
  return (
    <View style={styles.container}>
      {isRecording && (
        <Timer seconds={recordingTime} formatTime={formatTime} />
      )}
      <TouchableOpacity 
        style={[styles.recordButton, isRecording && styles.recordingButton]}
        onPress={isRecording ? onStopRecording : onStartRecording}
      >
        <View style={[styles.recordButtonInner, isRecording && styles.recordingInner]} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordButton: {
    width: DIMENSIONS.recordButton,
    height: DIMENSIONS.recordButton,
    borderRadius: DIMENSIONS.borderRadius.circle,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: SPACING.xs,
    borderColor: COLORS.text.white,
  },
  recordingButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  recordButtonInner: {
    width: DIMENSIONS.recordButtonInner,
    height: DIMENSIONS.recordButtonInner,
    borderRadius: DIMENSIONS.recordButtonInner / 2,
    backgroundColor: COLORS.text.white,
  },
  recordingInner: {
    borderRadius: DIMENSIONS.borderRadius.md,
    width: DIMENSIONS.recordButtonInnerSmall,
    height: DIMENSIONS.recordButtonInnerSmall,
  },
});

export default RecordingControls;
