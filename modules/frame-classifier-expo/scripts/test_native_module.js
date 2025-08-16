#!/usr/bin/env node

// Test script to verify native module loading
console.log('🧪 Testing Native Module Loading...');

try {
  // Try to require the module
  const FrameClassifierModule = require('../src/FrameClassifierModule.ts');
  
  console.log('✅ Module loaded successfully');
  console.log('Module type:', typeof FrameClassifierModule);
  console.log('Module keys:', Object.keys(FrameClassifierModule));
  
  // Test if methods exist
  const methods = [
    'initializeHybridWrapper',
    'loadModelHybrid', 
    'classifyImageHybrid',
    'switchBackend',
    'getCurrentBackend',
    'getAvailableBackends',
    'cleanup',
    'classifyImage',
    'loadModel'
  ];
  
  methods.forEach(method => {
    if (typeof FrameClassifierModule[method] === 'function') {
      console.log(`✅ ${method}: function`);
    } else {
      console.log(`❌ ${method}: ${typeof FrameClassifierModule[method]}`);
    }
  });
  
} catch (error) {
  console.error('❌ Failed to load module:', error.message);
  console.error('Stack:', error.stack);
}
