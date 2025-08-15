// Reexport the native module. On web, it will be resolved to FrameClassifierModule.web.ts
// and on native platforms to FrameClassifierModule.ts
export * from './src/FrameClassifier.types';
export { default } from './src/FrameClassifierModule';

