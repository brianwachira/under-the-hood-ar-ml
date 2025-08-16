# 🚀 Quick Start Guide

> **Get this native module demo running in 5 minutes!**

## ⚡ Super Quick Setup

### **1. Clone & Install**
```bash
git clone <your-repo-url>
cd under-the-hood-ar-ml
npm install
```

### **2. Generate Native Projects**
```bash
npm run prebuild
```

### **3. Build & Run**
```bash
# Build Android (if you have Android Studio)
cd android && ./gradlew assembleDebug

# Start the app
npm start
```

## 🔧 What You'll See

- **Image Picker**: Select images from your gallery
- **Real-time Classification**: ML-powered image analysis
- **Debug Interface**: Test all native module functions
- **Backend Switching**: Try different ML backends

## 🎯 Key Files to Explore

```
modules/frame-classifier-expo/
├── src/cpp/ExecutorchHybridWrapper.cpp    # C++ ML core
├── android/src/main/java/.../FrameClassifierModule.kt  # Android bridge
├── src/FrameClassifierModule.ts           # TypeScript API
└── CMakeLists.txt                         # Build config
```

## 🚨 Common Issues & Fixes

### **Build Fails**
```bash
cd android
./gradlew clean
./gradlew assembleDebug
```

### **Module Not Found**
```bash
npm run prebuild
```

### **App Crashes**
- Check device permissions
- Ensure you have the latest Expo Go app

## 📚 Learn More

- **README.md** - Comprehensive project documentation
- **DEMO_SCRIPT.md** - Talk demo flow and key points
- **Expo Modules Docs** - https://docs.expo.dev/modules/

## 🎉 Success!

When everything works, you'll see:
- ✅ App launches without errors
- ✅ Image picker works
- ✅ Classification returns results
- ✅ Debug interface responds

**You've just run a React Native app with custom native ML capabilities!** 🚀

---

*Questions? Check the README or open an issue!*
