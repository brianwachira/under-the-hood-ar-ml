import * as React from 'react';

import { FrameClassifierViewProps } from './FrameClassifier.types';

export default function FrameClassifierView(props: FrameClassifierViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
