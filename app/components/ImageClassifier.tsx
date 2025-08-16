import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import FrameClassifierModule, { Backend, ClassificationResult } from '../../modules/frame-classifier-expo/src/FrameClassifierModule';

interface ClassificationState {
  isProcessing: boolean;
  result: ClassificationResult | null;
  error: string | null;
  selectedImage: string | null;
  currentBackend: Backend;
  modelLoaded: boolean;
}

export default function ImageClassifier() {
  const [state, setState] = useState<ClassificationState>({
    isProcessing: false,
    result: null,
    error: null,
    selectedImage: null,
    currentBackend: Backend.Hybrid,
    modelLoaded: false,
  });

  const classifierRef = useRef<FrameClassifierModule | null>(null);

  useEffect(() => {
    initializeClassifier();
    return () => {
      cleanup();
    };
  }, []);

  const initializeClassifier = async () => {
    try {
      console.log('🚀 Initializing hybrid ExecuTorch wrapper...');
      
      // Initialize with Hybrid backend by default
      const result = await FrameClassifierModule.initializeHybridWrapper(Backend.Hybrid);
      
      if (result.success) {
        setState(prev => ({
          ...prev,
          currentBackend: result.backend as Backend,
          error: null
        }));
        
        console.log(`✅ Initialized with backend: ${getBackendName(result.backend)}`);
        
        // Try to load the test model
        await loadTestModel();
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error('❌ Initialization failed:', error);
      setState(prev => ({
        ...prev,
        error: `Initialization failed: ${error instanceof Error ? error.message : 'Unknown error'}`
      }));
    }
  };

  const loadTestModel = async () => {
    try {
      console.log('📥 Loading test model...');
      
      // Use the test model we created
      const modelPath = Platform.OS === 'ios' 
        ? 'test_model.et' 
        : '/data/data/com.yourapp/files/test_model.et';
      
      const result = await FrameClassifierModule.loadModelHybrid(modelPath);
      
      if (result.success) {
        setState(prev => ({
          ...prev,
          modelLoaded: true,
          error: null
        }));
        console.log('✅ Test model loaded successfully');
      } else {
        console.log('⚠ Test model loading failed (expected for placeholder model)');
      }
    } catch (error) {
      console.log('⚠ Test model loading failed (expected):', error);
    }
  };

  const requestPermissions = async () => {
    const { status: mediaStatus } = await MediaLibrary.requestPermissionsAsync();
    if (mediaStatus !== 'granted') {
      Alert.alert('Permission Required', 'Media library permission is required to access images.');
      return false;
    }
    return true;
  };

  const pickImage = async () => {
    try {
      const hasPermission = await requestPermissions();
      if (!hasPermission) return;

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const imageUri = result.assets[0].uri;
        setState(prev => ({
          ...prev,
          selectedImage: imageUri,
          result: null,
          error: null
        }));
        
        console.log('📸 Image selected:', imageUri);
      }
    } catch (error) {
      console.error('❌ Error picking image:', error);
      setState(prev => ({
        ...prev,
        error: `Failed to pick image: ${error instanceof Error ? error.message : 'Unknown error'}`
      }));
    }
  };

  const classifyImage = async () => {
    if (!state.selectedImage) {
      Alert.alert('No Image', 'Please select an image first.');
      return;
    }

    try {
      setState(prev => ({
        ...prev,
        isProcessing: true,
        error: null
      }));

      console.log(`🔍 Classifying image with ${getBackendName(state.currentBackend)} backend...`);
      
      const result = await FrameClassifierModule.classifyImageHybrid(state.selectedImage);
      
      if (result.success) {
        setState(prev => ({
          ...prev,
          result,
          isProcessing: false
        }));
        
        console.log('✅ Classification successful:', result);
      } else {
        throw new Error('Classification failed');
      }
    } catch (error) {
      console.error('❌ Classification error:', error);
      setState(prev => ({
        ...prev,
        error: `Classification failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        isProcessing: false
      }));
    }
  };

  const switchBackend = async (newBackend: Backend) => {
    try {
      console.log(`🔄 Switching to ${getBackendName(newBackend)} backend...`);
      
      const result = await FrameClassifierModule.switchBackend(newBackend);
      
      if (result.success) {
        setState(prev => ({
          ...prev,
          currentBackend: newBackend,
          result: null,
          error: null
        }));
        
        console.log(`✅ Switched to ${getBackendName(newBackend)} backend`);
        
        // Reload model for new backend
        await loadTestModel();
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error('❌ Backend switch failed:', error);
      setState(prev => ({
        ...prev,
        error: `Failed to switch backend: ${error instanceof Error ? error.message : 'Unknown error'}`
      }));
    }
  };

  const getBackendName = (backend: number): string => {
    switch (backend) {
      case Backend.Simple: return 'Simple';
      case Backend.ExecuTorch: return 'ExecuTorch';
      case Backend.Hybrid: return 'Hybrid';
      default: return 'Unknown';
    }
  };

  const cleanup = () => {
    try {
      FrameClassifierModule.cleanup();
      console.log('🧹 Cleanup completed');
    } catch (error) {
      console.error('❌ Cleanup error:', error);
    }
  };

  const getBackendColor = (backend: Backend) => {
    switch (backend) {
      case Backend.Simple: return '#4CAF50';
      case Backend.ExecuTorch: return '#2196F3';
      case Backend.Hybrid: return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🚀 Hybrid ExecuTorch Classifier</Text>
        <Text style={styles.subtitle}>Real-time image classification with multiple backends</Text>
      </View>

      {/* Backend Selection */}
      <View style={styles.backendSection}>
        <Text style={styles.sectionTitle}>Backend Selection</Text>
        <View style={styles.backendButtons}>
          {Object.values(Backend).map((backend) => (
            <TouchableOpacity
              key={backend}
              style={[
                styles.backendButton,
                { backgroundColor: getBackendColor(backend) },
                state.currentBackend === backend && styles.activeBackendButton
              ]}
              onPress={() => switchBackend(backend)}
            >
              <Text style={styles.backendButtonText}>
                {getBackendName(backend)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.currentBackend}>
          Current: {getBackendName(state.currentBackend)} 
          {state.modelLoaded && ' (Model Loaded)'}
        </Text>
      </View>

      {/* Image Selection */}
      <View style={styles.imageSection}>
        <Text style={styles.sectionTitle}>Image Selection</Text>
        <TouchableOpacity style={styles.pickButton} onPress={pickImage}>
          <Text style={styles.pickButtonText}>📸 Pick Image from Gallery</Text>
        </TouchableOpacity>
        
        {state.selectedImage && (
          <View style={styles.imageContainer}>
            <Image source={{ uri: state.selectedImage }} style={styles.selectedImage} />
            <TouchableOpacity 
              style={styles.classifyButton} 
              onPress={classifyImage}
              disabled={state.isProcessing}
            >
              {state.isProcessing ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.classifyButtonText}>🔍 Classify Image</Text>
              )}
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Results */}
      {state.result && (
        <View style={styles.resultsSection}>
          <Text style={styles.sectionTitle}>Classification Results</Text>
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>Label: {state.result.label}</Text>
            <Text style={styles.resultConfidence}>
              Confidence: {(state.result.confidence * 100).toFixed(2)}%
            </Text>
            <Text style={styles.resultBackend}>
              Backend: {getBackendName(state.result.backend)}
            </Text>
            <Text style={styles.resultModelType}>
              Model Type: {state.result.modelType}
            </Text>
          </View>
        </View>
      )}

      {/* Error Display */}
      {state.error && (
        <View style={styles.errorSection}>
          <Text style={styles.errorTitle}>❌ Error</Text>
          <Text style={styles.errorText}>{state.error}</Text>
        </View>
      )}

      {/* Status */}
      <View style={styles.statusSection}>
        <Text style={styles.sectionTitle}>System Status</Text>
        <Text style={styles.statusText}>
          • Backend: {getBackendName(state.currentBackend)}
        </Text>
        <Text style={styles.statusText}>
          • Model: {state.modelLoaded ? 'Loaded' : 'Not Loaded'}
        </Text>
        <Text style={styles.statusText}>
          • Processing: {state.isProcessing ? 'Yes' : 'No'}
        </Text>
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
  backendSection: {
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
  backendButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  backendButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    minWidth: 100,
    alignItems: 'center',
  },
  activeBackendButton: {
    borderWidth: 3,
    borderColor: '#fff',
  },
  backendButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  currentBackend: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
  },
  imageSection: {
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
  pickButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  pickButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  imageContainer: {
    alignItems: 'center',
  },
  selectedImage: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  classifyButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    minWidth: 150,
  },
  classifyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultsSection: {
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
  resultCard: {
    backgroundColor: '#e8f5e8',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  resultLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  resultConfidence: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  resultBackend: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  resultModelType: {
    fontSize: 16,
    color: '#666',
  },
  errorSection: {
    padding: 20,
    backgroundColor: '#ffebee',
    margin: 10,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#f44336',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#d32f2f',
    marginBottom: 10,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
  },
  statusSection: {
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
  statusText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
});
