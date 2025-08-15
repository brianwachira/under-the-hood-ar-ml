import { NativeModule, requireNativeModule } from 'expo';

import { FrameClassifierModuleEvents } from './FrameClassifier.types';

declare class FrameClassifierModule extends NativeModule<FrameClassifierModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<FrameClassifierModule>('FrameClassifier');
