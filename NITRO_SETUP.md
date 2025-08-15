# Nitro Modules Setup Guide

This guide explains how to set up and use Nitro Modules with this Expo project for real-time image classification.

## What We've Implemented

### 1. Hybrid Object Architecture

- **C++ Implementation**: `modules/cpp/FrameClassifier.hpp` and `modules/cpp/FrameClassifier.cpp`
- **TypeScript Interface**: `modules/FrameClassifier.ts` with proper Hybrid Object interface
- **Registration**: `modules/cpp/FrameClassifierRegistry.cpp` for automatic registration

### 2. Image Picker Integration

- Replaced camera functionality with `expo-image-picker`
- Users can select images from gallery instead of real-time camera streaming
- Better for testing and development

### 3. Proper Nitro Modules Usage

- Uses `NitroModules.createHybridObject()` for native bindings
- Fallback to mock implementation when native module isn't available
- Type-safe interfaces with proper Hybrid Object methods

## Current Status

✅ **Working**:

- TypeScript compilation
- Image picker functionality
- Mock classification with fallback
- Proper Nitro Modules architecture

🔄 **In Progress**:

- Native C++ module compilation
- Integration with ExecuTorch

## Next Steps to Complete Nitro Modules Integration

### 1. Build the C++ Module

The C++ code is ready but needs to be compiled. You'll need to:

```bash
# Create build directory
mkdir -p modules/build
cd modules/build

# Configure with CMake
cmake .. -DCMAKE_TOOLCHAIN_FILE=$ANDROID_NDK/build/cmake/android.toolchain.cmake \
         -DANDROID_ABI=arm64-v8a \
         -DANDROID_PLATFORM=android-21

# Build
make -j$(nproc)
```

### 2. Integrate with Android Build

Add to `android/app/build.gradle`:

```gradle
android {
    // ... existing config ...
    
    externalNativeBuild {
        cmake {
            path "src/main/cpp/CMakeLists.txt"
        }
    }
}
```

### 3. Integrate with iOS Build

Add to your Xcode project:

- Link the compiled library
- Add the C++ source files
- Configure build settings for C++

### 4. Test Native Module

Once compiled and linked:

1. The `FrameClassifier` Hybrid Object will be automatically registered
2. Native `classify()` method will be called instead of fallback
3. Real ExecuTorch inference can be implemented in C++

## Architecture Overview

```
TypeScript (React Native)
    ↓
FrameClassifier.createHybridObject('FrameClassifier')
    ↓
C++ Hybrid Object (FrameClassifier.cpp)
    ↓
ExecuTorch Runtime (future)
```

## Benefits of This Approach

1. **Performance**: Direct JSI bindings, no bridge overhead
2. **Type Safety**: Full TypeScript support with generated types
3. **Fallback**: Graceful degradation when native module isn't available
4. **Extensible**: Easy to add more methods and properties
5. **Cross-platform**: C++ code works on both iOS and Android

## Troubleshooting

### Common Issues

1. **"FrameClassifier native module not available"**
   - C++ module not compiled or linked
   - Check build logs and library paths

2. **TypeScript errors about Hybrid Object**
   - Ensure interface implements all required methods
   - Check Nitro Modules version compatibility

3. **Build failures**
   - Verify NDK/SDK paths
   - Check CMake configuration
   - Ensure all dependencies are available

### Debug Commands

```bash
# Check TypeScript compilation
npx tsc --noEmit

# Check if Expo is running
ps aux | grep "expo start"

# Check native build
cd modules/build && make clean && make
```

## Resources

- [Nitro Modules Documentation](https://nitro.margelo.com)
- [React Native C++ Integration](https://reactnative.dev/docs/native-modules-cpp)
- [ExecuTorch Documentation](https://pytorch.org/executorch/)
- [CMake for Android](https://developer.android.com/ndk/guides/cmake)
