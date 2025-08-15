// Reexport the native module. On web, it will be resolved to FrameClassifierModule.web.ts
// and on native platforms to FrameClassifierModule.ts
export { default } from './src/FrameClassifierModule';
export { default as FrameClassifierView } from './src/FrameClassifierView';
export * from  './src/FrameClassifier.types';
