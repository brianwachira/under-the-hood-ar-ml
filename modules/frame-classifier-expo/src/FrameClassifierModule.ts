import { requireNativeModule } from 'expo';

export interface ClassificationResult {
  success: boolean;
  label: string;
  confidence: number;
  modelType: string;
  backend: number;
}

export interface ModelLoadResult {
  success: boolean;
  modelPath: string;
  message: string;
}

export interface InitializationResult {
  success: boolean;
  backend: number;
  message: string;
}

export interface BackendSwitchResult {
  success: boolean;
  newBackend: number;
  message: string;
}

export interface AvailableBackends {
  simple: number;
  executorch: number;
  hybrid: number;
}

export enum Backend {
  Simple = 0,
  ExecuTorch = 1,
  Hybrid = 2
}

// Get the native module
let nativeModule: any;

try {
  nativeModule = requireNativeModule('FrameClassifier');
  console.log('✅ Native module loaded successfully:', Object.keys(nativeModule));
} catch (error) {
  console.error('❌ Failed to load native module:', error);
  nativeModule = {};
}

// Create a wrapper that ensures all methods are properly exposed
const FrameClassifierModule = {
  // Hybrid wrapper methods
  initializeHybridWrapper: async (backend: number): Promise<InitializationResult> => {
    if (nativeModule.initializeHybridWrapper) {
      return await nativeModule.initializeHybridWrapper(backend);
    }
    throw new Error('initializeHybridWrapper method not available');
  },
  
  loadModelHybrid: async (modelPath: string): Promise<ModelLoadResult> => {
    if (nativeModule.loadModelHybrid) {
      return await nativeModule.loadModelHybrid(modelPath);
    }
    throw new Error('loadModelHybrid method not available');
  },
  
  classifyImageHybrid: async (imagePath: string): Promise<ClassificationResult> => {
    if (nativeModule.classifyImageHybrid) {
      // Convert file:// URI to file path if needed
      let actualPath = imagePath;
      if (imagePath.startsWith('file://')) {
        actualPath = imagePath.replace('file://', '');
      }
      
      return await nativeModule.classifyImageHybrid(actualPath);
    }
    throw new Error('classifyImageHybrid method not available');
  },
  
  switchBackend: async (newBackend: number): Promise<BackendSwitchResult> => {
    if (nativeModule.switchBackend) {
      return await nativeModule.switchBackend(newBackend);
    }
    throw new Error('switchBackend method not available');
  },
  
  // Utility methods
  getCurrentBackend: (): number => {
    if (nativeModule.getCurrentBackend) {
      return nativeModule.getCurrentBackend();
    }
    return 2; // Default to Hybrid
  },
  
  getAvailableBackends: (): AvailableBackends => {
    if (nativeModule.getAvailableBackends) {
      return nativeModule.getAvailableBackends();
    }
    return { simple: 0, executorch: 1, hybrid: 2 };
  },
  
  cleanup: (): void => {
    if (nativeModule.cleanup) {
      nativeModule.cleanup();
    }
  },
  
  // Legacy methods
  classifyImage: async (imagePath: string): Promise<ClassificationResult> => {
    if (nativeModule.classifyImage) {
      // Convert file:// URI to file path if needed
      let actualPath = imagePath;
      if (imagePath.startsWith('file://')) {
        actualPath = imagePath.replace('file://', '');
      }
      
      return await nativeModule.classifyImage(actualPath);
    }
    throw new Error('classifyImage method not available');
  },
  
  loadModel: async (modelPath: string): Promise<ModelLoadResult> => {
    if (nativeModule.loadModel) {
      return await nativeModule.loadModel(modelPath);
    }
    throw new Error('loadModel method not available');
  },
};

export default FrameClassifierModule;
