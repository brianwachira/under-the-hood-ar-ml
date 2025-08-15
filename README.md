# Under the Hood AR ML - Real-time Frame Classification

This Expo project demonstrates real-time image classification using Nitro Modules and ExecuTorch for on-device machine learning inference.

## Features

- **Real-time Frame Classification**: Streams camera frames and classifies them using ExecuTorch
- **Nitro Modules Integration**: Uses React Native Nitro Modules for high-performance native bindings
- **Cross-platform Support**: Works on both iOS and Android
- **Type-safe APIs**: Full TypeScript support with generated type definitions

## Project Structure

```
├── app/                           # Expo App Router pages/components
│   ├── (tabs)/
│   │   └── index.tsx             # Main app with frame classification
├── components/
│   ├── FrameStreamer.tsx         # Camera frame capture and streaming
│   └── ClassificationOverlay.tsx # Real-time classification results display
├── modules/                       # Custom Nitro module code
│   ├── FrameClassifier.nitro.ts  # Nitro TS interface definition
│   ├── ios/                      # iOS native implementation
│   │   └── FrameClassifier.swift
│   └── android/                  # Android native implementation
│       └── FrameClassifierModule.kt
├── nitro.json                    # Nitro configuration
├── metro.config.js               # Metro bundler configuration
└── package.json
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Prebuild the Project

Generate native iOS and Android folders:

```bash
# For both platforms
npm run prebuild

# Or for specific platforms
npm run prebuild:ios
npm run prebuild:android
```

### 3. Generate Nitro Bindings

After prebuild, generate the native bindings:

```bash
npm run nitro-codegen
```

### 4. Run the App

```bash
# iOS
npm run run:ios

# Android
npm run run:android
```

## How It Works

1. **FrameStreamer Component**: Captures frames from the device camera every 500ms
2. **FrameClassifier Module**: Native module that processes images using ExecuTorch
3. **ClassificationOverlay**: Displays real-time classification results with confidence scores
4. **Nitro Integration**: Provides high-performance bridge between React Native and native code

## Current Implementation

- **Mock Classification**: Currently returns placeholder results ("mock_object" with 85% confidence)
- **ExecuTorch Ready**: Native code structure is ready for real model integration
- **Performance Optimized**: Uses background threads and minimal bridge calls

## Next Steps

1. **Add Real Model**: Replace mock logic with actual ExecuTorch model loading and inference
2. **Model Optimization**: Implement model quantization and optimization for mobile
3. **Performance Tuning**: Adjust frame capture frequency and image quality based on device performance
4. **Error Handling**: Add robust error handling for model loading and inference failures

## Dependencies

- `react-native-nitro-modules`: High-performance native module system
- `react-native-executorch`: ExecuTorch runtime for mobile
- `expo-camera`: Camera access and frame capture
- `expo-media-library`: Media file access

## Troubleshooting

### Common Issues

1. **Prebuild Errors**: Ensure you have Xcode (iOS) and Android Studio (Android) properly configured
2. **Camera Permissions**: Grant camera permissions when prompted
3. **Native Build Issues**: Clean and rebuild after making changes to native code

### Development Commands

```bash
# Clean and rebuild
npm run reset-project
npm run prebuild
npm run nitro-codegen

# Run with specific platform
expo run:ios --device
expo run:android --device
```

## License

This project is part of the "Under the Hood AR ML" series exploring real-time machine learning on mobile devices.
