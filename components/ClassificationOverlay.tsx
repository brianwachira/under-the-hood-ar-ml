import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ClassificationResult } from '../modules/frame-classifier-expo/src/FrameClassifier.types';

interface ClassificationOverlayProps {
  result: ClassificationResult | null;
  isVisible: boolean;
}

export default function ClassificationOverlay({ result, isVisible }: ClassificationOverlayProps) {
  if (!isVisible || !result) {
    return null;
  }

  const confidencePercentage = Math.round(result.confidence * 100);

  return (
    <View style={styles.overlay}>
      <View style={styles.resultContainer}>
        <Text style={styles.label}>{result.label}</Text>
        <Text style={styles.confidence}>
          Confidence: {confidencePercentage}%
        </Text>
        <View style={styles.confidenceBar}>
          <View 
            style={[
              styles.confidenceFill, 
              { width: `${confidencePercentage}%` }
            ]} 
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 10,
    padding: 15,
    minWidth: 150,
  },
  resultContainer: {
    alignItems: 'center',
  },
  label: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    textTransform: 'capitalize',
  },
  confidence: {
    color: 'white',
    fontSize: 14,
    marginBottom: 10,
  },
  confidenceBar: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  confidenceFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 3,
  },
});
