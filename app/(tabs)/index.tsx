import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import ClassificationOverlay from '@/components/ClassificationOverlay';
import FrameStreamer from '@/components/FrameStreamer';
import { ClassificationResult } from '@/modules/frame-classifier-expo/src/FrameClassifier.types';

export default function HomeScreen() {
  const [classificationResult, setClassificationResult] = useState<ClassificationResult | null>(null);
  const [hasResult, setHasResult] = useState(false);

  const handleClassificationResult = (result: ClassificationResult) => {
    setClassificationResult(result);
    setHasResult(true);
  };

  return (
    <View style={styles.container}>
      <FrameStreamer onClassificationResult={handleClassificationResult} />
      <ClassificationOverlay 
        result={classificationResult} 
        isVisible={hasResult} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
