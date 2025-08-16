# 🚀 Expo Prebuilds Part 2: Creating Native Modules

> **A comprehensive guide to building custom native modules with Expo prebuilds, featuring a real-time image classification system using ExecuTorch.**

## 📋 Table of Contents

- [Overview](#overview)
- [What This Project Demonstrates](#what-this-project-demonstrates)
- [Architecture](#architecture)
- [Key Concepts](#key-concepts)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Building the Native Module](#building-the-native-module)
- [Integration with Expo](#integration-with-expo)
- [Testing & Debugging](#testing--debugging)
- [Common Pitfalls & Solutions](#common-pitfalls--solutions)
- [Production Considerations](#production-considerations)

## 🎯 Overview

This project demonstrates how to create a **custom native module** for Expo that integrates with **ExecuTorch** for on-device machine learning inference. It's designed to showcase the power and flexibility of Expo's prebuild system when you need native functionality beyond what's available in the standard Expo SDK.

### 🎤 Perfect for Talks About:
- **Expo Prebuilds** - How to extend Expo with native code
- **Native Module Development** - Creating custom native functionality
- **ML Integration** - Bringing machine learning to React Native
- **Cross-Platform Development** - iOS and Android from one codebase

## 🔥 What This Project Demonstrates

### ✅ **Expo Prebuild Capabilities**
- Custom native module creation
- C++ code integration
- JNI/Swift bridging
- CMake build system integration

### ✅ **Advanced Native Features**
- Real-time image classification
- ExecuTorch ML framework integration
- Hybrid backend system (Simple/ExecuTorch/Hybrid)
- Performance-optimized inference

### ✅ **Production-Ready Patterns**
- Proper error handling
- Memory management
- Backend switching
- Comprehensive testing

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    React Native App                        │
├─────────────────────────────────────────────────────────────┤
│                 TypeScript Interface                       │
├─────────────────────────────────────────────────────────────┤
│              Native Module Bridge                          │
├─────────────────────────────────────────────────────────────┤
│              C++ ExecuTorch Integration                    │
├─────────────────────────────────────────────────────────────┤
│                    ML Models                               │
└─────────────────────────────────────────────────────────────┘
```

### **Key Components:**

1. **React Native UI** - Image picker and classification display
2. **TypeScript Interface** - Type-safe native module API
3. **Kotlin/Swift Module** - Platform-specific native code
4. **C++ Core** - ExecuTorch integration and ML inference
5. **CMake Build** - Cross-platform C++ compilation

## 🧠 Key Concepts

### **1. Expo Prebuilds**
Expo prebuilds generate native iOS and Android projects from your Expo configuration, allowing you to:
- Add custom native modules
- Integrate third-party native libraries
- Modify native project files
- Maintain full control over the native layer

### **2. Native Module Architecture**
```
JavaScript/TypeScript ←→ Native Module ←→ C++ Library
     (React Native)         (Kotlin/Swift)    (ExecuTorch)
```

### **3. Hybrid Backend System**
- **Simple Backend**: Lightweight tensor simulation for testing
- **ExecuTorch Backend**: Full ML framework integration
- **Hybrid Backend**: Fallback strategy with performance optimization

## 📁 Project Structure

```
under-the-hood-ar-ml/
├── app/                                    # React Native app
│   ├── components/
│   │   ├── ImageClassifier.tsx            # Main UI component
│   │   └── ImageClassifierDebug.tsx       # Debug interface
│   └── (tabs)/
│       └── index.tsx                      # Main screen
├── modules/
│   └── frame-classifier-expo/             # Custom native module
│       ├── src/
│       │   ├── cpp/                       # C++ source code
│       │   │   ├── ExecutorchHybridWrapper.cpp
│       │   │   ├── SimpleTensor.cpp
│       │   │   └── ExecutorchIntegration.cpp
│       │   ├── FrameClassifierModule.ts   # TypeScript interface
│       │   └── FrameClassifierModule.kt   # Android implementation
│       ├── android/                       # Android-specific code
│       │   ├── src/main/cpp/
│       │   │   └── FrameClassifierHybridJNI.cpp
│       │   └── build.gradle
│       ├── ios/                           # iOS-specific code
│       ├── CMakeLists.txt                 # C++ build configuration
│       └── package.json                   # Module configuration
├── android/                                # Generated Android project
├── ios/                                    # Generated iOS project
└── package.json                            # Main project configuration
```

## 🛠️ Setup & Installation

### **Prerequisites**
- Node.js 18+
- Expo CLI
- Android Studio (for Android development)
- Xcode (for iOS development)
- CMake 3.18+

### **Installation Steps**

1. **Clone and Install Dependencies**
   ```bash
   git clone <repository-url>
   cd under-the-hood-ar-ml
   npm install
   ```

2. **Generate Native Projects**
   ```bash
   npm run prebuild
   ```

3. **Build for Android**
   ```bash
   cd android
   ./gradlew assembleDebug
   ```

4. **Run the App**
   ```bash
   npm start
   ```

## 🔨 Building the Native Module

### **1. Module Structure**
The native module follows Expo's module template structure:
- **`src/`** - TypeScript interface and shared code
- **`android/`** - Android-specific implementation
- **`ios/`** - iOS-specific implementation
- **`CMakeLists.txt`** - C++ build configuration

### **2. C++ Integration**
```cmake
# CMakeLists.txt
add_library(expo-frame-classifier SHARED
    src/cpp/ExecutorchHybridWrapper.cpp
    src/cpp/SimpleTensor.cpp
    android/src/main/cpp/FrameClassifierHybridJNI.cpp
)
```

### **3. JNI Bridge**
```cpp
// FrameClassifierHybridJNI.cpp
JNIEXPORT jlong JNICALL
Java_expo_modules_frameclassifier_FrameClassifierModule_executorchHybridWrapperCreate(
    JNIEnv *env, jobject thiz, jint backend) {
    ExecutorchHybridWrapper* wrapper = executorch_hybrid_wrapper_create(backend);
    return reinterpret_cast<jlong>(wrapper);
}
```

### **4. Kotlin Implementation**
```kotlin
// FrameClassifierModule.kt
AsyncFunction("initializeHybridWrapper") { backend: Int, promise: Promise ->
    hybridWrapperPtr = executorchHybridWrapperCreate(backend)
    if (hybridWrapperPtr != 0L) {
        promise.resolve(mapOf("success" to true))
    } else {
        promise.reject("INIT_ERROR", "Failed to create wrapper")
    }
}
```

## 🔗 Integration with Expo

### **1. Module Registration**
```json
// expo-module.config.json
{
  "platforms": ["apple", "android", "web"],
  "android": {
    "modules": ["expo.modules.frameclassifier.FrameClassifierModule"]
  }
}
```

### **2. Package Configuration**
```json
// package.json
{
  "dependencies": {
    "expo-frame-classifier": "file:./modules/frame-classifier-expo"
  }
}
```

### **3. TypeScript Interface**
```typescript
// FrameClassifierModule.ts
const FrameClassifierModule = {
  initializeHybridWrapper: async (backend: number) => {
    return await nativeModule.initializeHybridWrapper(backend);
  },
  classifyImageHybrid: async (imagePath: string) => {
    return await nativeModule.classifyImageHybrid(imagePath);
  }
};
```

## 🧪 Testing & Debugging

### **Debug Component**
The project includes a comprehensive debug interface that tests:
- Module initialization
- Model loading
- Image classification
- Backend switching

### **Testing Commands**
```bash
# Run comprehensive system test
./modules/frame-classifier-expo/scripts/test_complete_system.sh

# Test C++ compilation
cd android && ./gradlew assembleDebug

# Test module loading
npm run test:module
```

## ⚠️ Common Pitfalls & Solutions

### **1. Duplicate Module Files**
**Problem**: Multiple versions of the same module causing conflicts
**Solution**: Ensure only one implementation exists per platform

### **2. CMake Configuration Issues**
**Problem**: Missing source files or incorrect paths
**Solution**: Verify all paths in CMakeLists.txt are correct

### **3. JNI Function Mismatches**
**Problem**: Function signatures don't match between Java and C++
**Solution**: Ensure exact function name matching and parameter types

### **4. Build Cache Issues**
**Problem**: Old compiled files interfering with new builds
**Solution**: Clean build cache regularly with `./gradlew clean`

## 🚀 Production Considerations

### **Performance Optimization**
- Use hybrid backend for production
- Implement proper memory management
- Add error handling and fallbacks

### **Security**
- Validate all input parameters
- Implement proper error boundaries
- Secure model file storage

### **Maintenance**
- Regular dependency updates
- Comprehensive testing suite
- Documentation maintenance

## 🎯 Use Cases

This native module pattern is perfect for:
- **Machine Learning Integration** - TensorFlow, PyTorch, ExecuTorch
- **Computer Vision** - Image processing, object detection
- **Audio Processing** - Real-time audio analysis
- **Hardware Integration** - Custom sensors, IoT devices
- **Performance-Critical Operations** - Real-time data processing

## 📚 Resources

- [Expo Modules Documentation](https://docs.expo.dev/modules/introduction/)
- [React Native Native Modules](https://reactnative.dev/docs/native-modules-android)
- [ExecuTorch Documentation](https://pytorch.org/executorch/)
- [CMake Tutorial](https://cmake.org/cmake/help/latest/guide/tutorial/)

## 🤝 Contributing

This project serves as a reference implementation for:
- Expo developers learning native module creation
- Teams integrating ML frameworks with React Native
- Developers exploring hybrid native/web approaches

## 📄 License

MIT License - Feel free to use this as a reference for your own projects!

---

**Built with ❤️ for the Expo community**

*Perfect for talks, workshops, and learning advanced Expo development techniques.*
