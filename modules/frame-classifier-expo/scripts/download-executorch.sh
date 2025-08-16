#!/bin/bash

# Script to download ExecuTorch C++ libraries and headers
set -e

echo "🚀 Downloading ExecuTorch C++ libraries..."

# Create directories
mkdir -p third_party/executorch/include
mkdir -p third_party/executorch/lib/android/arm64-v8a
mkdir -p third_party/executorch/lib/android/armeabi-v7a
mkdir -p third_party/executorch/lib/android/x86
mkdir -p third_party/executorch/lib/android/x86_64

# Download ExecuTorch from official source
EXECUTORCH_VERSION="0.2.0"
EXECUTORCH_URL="https://github.com/pytorch/executorch/archive/refs/tags/v${EXECUTORCH_VERSION}.tar.gz"

echo "📥 Downloading ExecuTorch v${EXECUTORCH_VERSION}..."

# Download and extract
curl -L -o executorch.tar.gz "${EXECUTORCH_URL}"
tar -xzf executorch.tar.gz
rm executorch.tar.gz

# Copy headers
echo "📁 Copying headers..."
cp -r "executorch-${EXECUTORCH_VERSION}/runtime/core/"* third_party/executorch/include/
cp -r "executorch-${EXECUTORCH_VERSION}/runtime/executor/"* third_party/executorch/include/
cp -r "executorch-${EXECUTORCH_VERSION}/runtime/kernel/"* third_party/executorch/include/

# Clean up
rm -rf "executorch-${EXECUTORCH_VERSION}"

echo "✅ ExecuTorch C++ libraries downloaded successfully!"
echo "📂 Headers are in: third_party/executorch/include/"
echo "📂 Library directories created in: third_party/executorch/lib/android/"
echo ""
echo "⚠️  Note: You'll need to build the actual libraries for each architecture"
echo "   or download pre-built binaries from ExecuTorch releases."
