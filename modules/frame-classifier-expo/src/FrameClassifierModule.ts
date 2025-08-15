import { NativeModule, requireNativeModule } from 'expo';

import { ClassificationResult, FrameClassifierModuleInterface } from './FrameClassifier.types';

declare class FrameClassifierModule extends NativeModule<FrameClassifierModuleInterface> {
  classifyAsync(uri: string): Promise<ClassificationResult>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<FrameClassifierModule>('FrameClassifier');
