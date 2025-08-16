# 🎤 Demo Script: Expo Prebuilds Part 2 - Creating Native Modules

## 🎯 Talk Overview
**Title**: Expo Prebuilds Part 2: Creating Native Modules  
**Duration**: 15-20 minutes  
**Audience**: Expo developers, React Native developers, ML engineers  

## 🚀 Demo Flow

### **1. Introduction (2 minutes)**
- **Hook**: "What if you could bring the power of ExecuTorch to your Expo app?"
- **Problem**: Standard Expo SDK doesn't include ML frameworks
- **Solution**: Custom native modules with Expo prebuilds

### **2. Project Overview (3 minutes)**
- **Show the README** - Highlight the architecture diagram
- **Key Points**:
  - Real-time image classification
  - Hybrid backend system (Simple/ExecuTorch/Hybrid)
  - Cross-platform (iOS/Android)
  - Type-safe TypeScript APIs

### **3. Live Demo (8 minutes)**

#### **Step 1: Show the App Running**
```bash
npm start
# Run on device/simulator
```
- **Point out**: Clean UI, image picker, classification results
- **Highlight**: This is a React Native app with native ML capabilities

#### **Step 2: Show the Native Module Structure**
```bash
# Navigate to the module
cd modules/frame-classifier-expo
ls -la
```
- **Key Files to Show**:
  - `src/cpp/ExecutorchHybridWrapper.cpp` - C++ core
  - `android/src/main/java/.../FrameClassifierModule.kt` - Android bridge
  - `CMakeLists.txt` - Build configuration

#### **Step 3: Show the Build Process**
```bash
# Clean and rebuild
cd android
./gradlew clean
./gradlew assembleDebug
```
- **Point out**: CMake compiling C++, Gradle building Android
- **Highlight**: This is where the magic happens - native code compilation

#### **Step 4: Show the TypeScript Interface**
```bash
# Open the interface file
code modules/frame-classifier-expo/src/FrameClassifierModule.ts
```
- **Key Points**:
  - Type-safe native module API
  - Promise-based async functions
  - Error handling and fallbacks

#### **Step 5: Show the Debug Component**
- **Navigate to**: Debug interface in the app
- **Test**: Initialization → Model Loading → Classification
- **Point out**: Real-time feedback from native module

### **4. Technical Deep Dive (4 minutes)**

#### **Architecture Breakdown**
```
React Native ←→ TypeScript ←→ Kotlin/Swift ←→ C++ ←→ ExecuTorch
```

#### **Key Implementation Details**
- **JNI Bridge**: How Java calls C++
- **CMake Integration**: Cross-platform C++ compilation
- **Error Handling**: Graceful fallbacks and user feedback
- **Performance**: Background threads and minimal bridge calls

#### **Common Pitfalls We Solved**
- **Duplicate files**: Multiple module versions causing conflicts
- **Build cache issues**: Old compiled files interfering
- **Path mismatches**: CMake and Gradle configuration issues

### **5. Q&A and Next Steps (3 minutes)**

#### **Questions to Expect**
- "How do you debug native module issues?"
- "Can you use this with other ML frameworks?"
- "What about iOS implementation?"
- "Performance compared to pure React Native?"

#### **Next Steps for Audience**
- **Try it**: Clone and run the project
- **Extend it**: Add your own ML models
- **Learn more**: Check the comprehensive README
- **Resources**: Expo modules documentation

## 🎬 Demo Preparation Checklist

### **Before the Talk**
- [ ] Project builds successfully (`npm run prebuild`)
- [ ] Android build works (`./gradlew assembleDebug`)
- [ ] App runs on device/simulator
- [ ] Debug component shows all features working
- [ ] README is up to date

### **During the Demo**
- [ ] Have backup screenshots ready
- [ ] Know the key file paths by heart
- [ ] Have the demo commands ready to copy/paste
- [ ] Prepare for common questions
- [ ] Keep the flow moving smoothly

### **Key Commands to Remember**
```bash
# Start the app
npm start

# Rebuild native code
npm run prebuild

# Build Android
cd android && ./gradlew assembleDebug

# Show module structure
ls -la modules/frame-classifier-expo/
```

## 🎯 Key Talking Points

### **Why This Matters**
- **Expo Flexibility**: You're not locked into the SDK
- **Performance**: Native code for performance-critical operations
- **Integration**: Bring any native library to Expo
- **Learning**: Understand the full React Native stack

### **Real-World Applications**
- **ML Apps**: Image recognition, text analysis, audio processing
- **Hardware Integration**: Custom sensors, IoT devices
- **Performance**: Real-time data processing, gaming
- **Enterprise**: Custom native libraries, legacy code integration

### **Success Metrics**
- **Clean Build**: No compilation errors
- **Working App**: Classification results displayed
- **Debug Interface**: All functions responding
- **Performance**: Smooth, responsive UI

## 🚨 Troubleshooting Tips

### **If Something Breaks**
1. **Build Issues**: `./gradlew clean` then rebuild
2. **Module Not Found**: Check `expo-module.config.json`
3. **C++ Errors**: Verify `CMakeLists.txt` paths
4. **Runtime Errors**: Check debug component logs

### **Common Issues**
- **Permission Denied**: Check file paths and permissions
- **Library Not Found**: Verify native library compilation
- **Function Not Available**: Check JNI function names match

## 🎉 Demo Success Indicators

- ✅ **App launches** without errors
- ✅ **Image picker** works and selects images
- ✅ **Classification** returns results (not "error")
- ✅ **Debug interface** shows all functions working
- ✅ **Build process** completes successfully
- ✅ **Audience engagement** with questions

---

**Remember**: This demo shows the power and flexibility of Expo prebuilds. You're not just building an app - you're extending the platform itself! 🚀
