import { registerWebModule, NativeModule } from 'expo';

import { ChangeEventPayload } from './FrameClassifier.types';

type FrameClassifierModuleEvents = {
  onChange: (params: ChangeEventPayload) => void;
}

class FrameClassifierModule extends NativeModule<FrameClassifierModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
};

export default registerWebModule(FrameClassifierModule, 'FrameClassifierModule');
