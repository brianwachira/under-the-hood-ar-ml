import React, { useEffect, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

// Import the module with debugging
import FrameClassifierModule, { Backend } from '../../modules/frame-classifier-expo/src/FrameClassifierModule';

export default function ImageClassifierDebug() {
  const [debugInfo, setDebugInfo] = useState<string[]>([]);
  const [moduleStatus, setModuleStatus] = useState<string>('Unknown');

  const addDebugInfo = (info: string) => {
    setDebugInfo(prev => [...prev, `${new Date().toLocaleTimeString()}: ${info}`]);
  };

  useEffect(() => {
    addDebugInfo('Component mounted');
    debugModule();
  }, []);

  const debugModule = () => {
    try {
      addDebugInfo('=== MODULE DEBUGGING ===');
      
      // Check if module exists
      if (FrameClassifierModule) {
        addDebugInfo('✅ FrameClassifierModule exists');
        setModuleStatus('Module Found');
        
        // Check module type
        addDebugInfo(`Module type: ${typeof FrameClassifierModule}`);
        addDebugInfo(`Module constructor: ${FrameClassifierModule.constructor.name}`);
        
        // Check available methods
        const methods = Object.getOwnPropertyNames(FrameClassifierModule);
        addDebugInfo(`Available methods: ${methods.join(', ')}`);
        
        // Check specific methods
        if (typeof FrameClassifierModule.initializeHybridWrapper === 'function') {
          addDebugInfo('✅ initializeHybridWrapper is a function');
        } else {
          addDebugInfo('❌ initializeHybridWrapper is NOT a function');
          addDebugInfo(`Type: ${typeof FrameClassifierModule.initializeHybridWrapper}`);
        }
        
        if (typeof FrameClassifierModule.classifyImageHybrid === 'function') {
          addDebugInfo('✅ classifyImageHybrid is a function');
        } else {
          addDebugInfo('❌ classifyImageHybrid is NOT a function');
          addDebugInfo(`Type: ${typeof FrameClassifierModule.classifyImageHybrid}`);
        }
        
        if (typeof FrameClassifierModule.switchBackend === 'function') {
          addDebugInfo('✅ switchBackend is a function');
        } else {
          addDebugInfo('❌ switchBackend is NOT a function');
          addDebugInfo(`Type: ${typeof FrameClassifierModule.switchBackend}`);
        }
        
        // Try to get available backends
        try {
          const backends = FrameClassifierModule.getAvailableBackends?.();
          addDebugInfo(`Available backends: ${JSON.stringify(backends)}`);
        } catch (e) {
          addDebugInfo(`❌ Error getting backends: ${e}`);
        }
        
      } else {
        addDebugInfo('❌ FrameClassifierModule is null/undefined');
        setModuleStatus('Module Not Found');
      }
      
    } catch (error) {
      addDebugInfo(`❌ Error during debugging: ${error}`);
      setModuleStatus('Error');
    }
  };

  const testInitialization = async () => {
    try {
      addDebugInfo('=== TESTING INITIALIZATION ===');
      
      if (typeof FrameClassifierModule.initializeHybridWrapper === 'function') {
        addDebugInfo('Calling initializeHybridWrapper...');
        const result = await FrameClassifierModule.initializeHybridWrapper(Backend.Hybrid);
        addDebugInfo(`✅ Initialization result: ${JSON.stringify(result)}`);
        
        // Check if we got a valid result
        if (result && result.success) {
          addDebugInfo('✅ Initialization successful!');
        } else {
          addDebugInfo('❌ Initialization failed or returned false');
        }
      } else {
        addDebugInfo('❌ initializeHybridWrapper is not available');
      }
      
    } catch (error) {
      addDebugInfo(`❌ Initialization error: ${error}`);
    }
  };

  const testLoadModel = async () => {
    try {
      addDebugInfo('=== TESTING MODEL LOADING ===');
      
      if (typeof FrameClassifierModule.loadModelHybrid === 'function') {
        addDebugInfo('✅ loadModelHybrid method is available');
        
        // First check if we have a wrapper initialized
        try {
          const currentBackend = FrameClassifierModule.getCurrentBackend?.();
          addDebugInfo(`Current backend: ${currentBackend}`);
        } catch (e) {
          addDebugInfo(`⚠️ Could not get current backend: ${e}`);
        }
        
        addDebugInfo('Calling loadModelHybrid...');
        // Try different possible model paths
        const possiblePaths = [
          'test_model.et',           // Simple relative path
          '/test_model.et',          // Root path
          'model.et',                // Even simpler
          'dummy.et'                 // Dummy path
        ];
        
        let modelLoaded = false;
        for (const modelPath of possiblePaths) {
          try {
            addDebugInfo(`Trying model path: ${modelPath}`);
            const result = await FrameClassifierModule.loadModelHybrid(modelPath);
            addDebugInfo(`✅ Model loaded from: ${modelPath}`);
            addDebugInfo(`Result: ${JSON.stringify(result)}`);
            
            if (result && result.success) {
              addDebugInfo('✅ Model loading successful!');
              modelLoaded = true;
              break;
            } else {
              addDebugInfo(`⚠️ Model loading returned false: ${JSON.stringify(result)}`);
            }
          } catch (e) {
            addDebugInfo(`❌ Failed to load from ${modelPath}: ${e}`);
          }
        }
        
        if (!modelLoaded) {
          addDebugInfo('❌ All model paths failed. Model loading unsuccessful.');
        }
      } else {
        addDebugInfo('❌ loadModelHybrid is not available');
      }
      
    } catch (error) {
      addDebugInfo(`❌ Model loading error: ${error}`);
    }
  };

  const testClassification = async () => {
    try {
      addDebugInfo('=== TESTING CLASSIFICATION ===');
      
      // First ensure we have a model loaded
      if (typeof FrameClassifierModule.loadModelHybrid === 'function') {
        addDebugInfo('Loading test model first...');
        try {
          await FrameClassifierModule.loadModelHybrid('/data/local/tmp/test_model.et');
          addDebugInfo('✅ Test model loaded');
        } catch (e) {
          addDebugInfo(`⚠️ Model loading failed, but continuing: ${e}`);
        }
      }
      
      if (typeof FrameClassifierModule.classifyImageHybrid === 'function') {
        addDebugInfo('Calling classifyImageHybrid...');
        // Use a test image path that might exist
        const result = await FrameClassifierModule.classifyImageHybrid('/data/local/tmp/test_image.jpg');
        addDebugInfo(`✅ Classification result: ${JSON.stringify(result)}`);
      } else {
        addDebugInfo('❌ classifyImageHybrid is not available');
      }
      
    } catch (error) {
      addDebugInfo(`❌ Classification error: ${error}`);
    }
  };

  const testBackendSwitch = async () => {
    try {
      addDebugInfo('=== TESTING BACKEND SWITCH ===');
      
      if (typeof FrameClassifierModule.switchBackend === 'function') {
        addDebugInfo('Calling switchBackend...');
        const result = await FrameClassifierModule.switchBackend(Backend.Simple);
        addDebugInfo(`✅ Backend switch result: ${JSON.stringify(result)}`);
      } else {
        addDebugInfo('❌ switchBackend is not available');
      }
      
    } catch (error) {
      addDebugInfo(`❌ Backend switch error: ${error}`);
    }
  };

  const clearDebug = () => {
    setDebugInfo([]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🔍 FrameClassifier Debug</Text>
        <Text style={styles.subtitle}>Module Status: {moduleStatus}</Text>
      </View>

      <View style={styles.debugSection}>
        <Text style={styles.sectionTitle}>Debug Controls</Text>
        <TouchableOpacity style={styles.debugButton} onPress={debugModule}>
          <Text style={styles.debugButtonText}>🔍 Debug Module</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.debugButton} onPress={testInitialization}>
          <Text style={styles.debugButtonText}>🚀 Test Initialization</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.debugButton} onPress={testLoadModel}>
          <Text style={styles.debugButtonText}>📦 Test Model Loading</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.debugButton} onPress={testClassification}>
          <Text style={styles.debugButtonText}>🔍 Test Classification</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.debugButton} onPress={testBackendSwitch}>
          <Text style={styles.debugButtonText}>🔄 Test Backend Switch</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.debugButton} onPress={clearDebug}>
          <Text style={styles.debugButtonText}>🧹 Clear Debug</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.logSection}>
        <Text style={styles.sectionTitle}>Debug Log</Text>
        <View style={styles.logContainer}>
          {debugInfo.map((info, index) => (
            <Text key={index} style={styles.logText}>
              {info}
            </Text>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  debugSection: {
    padding: 20,
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  debugButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  debugButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logSection: {
    padding: 20,
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 30,
  },
  logContainer: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    maxHeight: 400,
  },
  logText: {
    fontSize: 12,
    color: '#333',
    marginBottom: 5,
    fontFamily: 'monospace',
  },
});
