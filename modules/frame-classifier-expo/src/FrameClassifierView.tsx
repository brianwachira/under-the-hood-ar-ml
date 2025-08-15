import { requireNativeView } from 'expo';
import * as React from 'react';

import { FrameClassifierViewProps } from './FrameClassifier.types';

const NativeView: React.ComponentType<FrameClassifierViewProps> =
  requireNativeView('FrameClassifier');

export default function FrameClassifierView(props: FrameClassifierViewProps) {
  return <NativeView {...props} />;
}
