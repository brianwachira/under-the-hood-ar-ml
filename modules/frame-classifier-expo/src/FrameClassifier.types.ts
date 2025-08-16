import type { StyleProp, ViewStyle } from 'react-native';

export interface ClassificationResult {
  label: string;
  confidence: number;
}

export interface ClassificationResult {
  label: string;
  confidence: number;
  error?: string;
}

export interface ModelInitResult {
  success: boolean;
  message: string;
}

export interface FrameClassifierModuleInterface {
  [key: string]: any; // Add index signature for Expo compatibility
  initializeModel(modelPath: string): Promise<ModelInitResult>;
  classifyAsync(uri: string): Promise<ClassificationResult>;
  isModelLoaded(): Promise<boolean>;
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
