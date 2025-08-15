import type { StyleProp, ViewStyle } from 'react-native';

export interface ClassificationResult {
  label: string;
  confidence: number;
}

export interface FrameClassifierModuleInterface {
  [key: string]: any; // Add index signature for Expo compatibility
  classifyAsync(uri: string): Promise<ClassificationResult>;
}

export type OnLoadEventPayload = {
  url: string;
};

export type FrameClassifierModuleEvents = {
  onChange: (params: ChangeEventPayload) => void;
};

export type ChangeEventPayload = {
  value: string;
};

export type FrameClassifierViewProps = {
  url: string;
  onLoad: (event: { nativeEvent: OnLoadEventPayload }) => void;
  style?: StyleProp<ViewStyle>;
};
