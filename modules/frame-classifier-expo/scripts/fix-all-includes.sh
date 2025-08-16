#!/bin/bash

# Comprehensive script to fix all ExecuTorch header include paths
set -e

echo "🔧 Fixing ALL ExecuTorch header include paths..."

cd third_party/executorch/include

# Fix all remaining hardcoded paths
echo "📝 Updating all include paths..."

# Find and replace all executorch/runtime paths (only regular files, not symlinks)
find . -type f \( -name "*.h" -o -name "*.cpp" \) | xargs sed -i '' 's|<executorch/runtime/core/|"|g'
find . -type f \( -name "*.h" -o -name "*.cpp" \) | xargs sed -i '' 's|<executorch/runtime/executor/|"|g'
find . -type f \( -name "*.h" -o -name "*.cpp" \) | xargs sed -i '' 's|<executorch/runtime/platform/|"platform/|g'
find . -type f \( -name "*.h" -o -name "*.cpp" \) | xargs sed -i '' 's|<executorch/runtime/kernel/|"kernel/|g'

# Fix specific problematic files
if [ -f method_meta.h ]; then
    sed -i '' 's|"exec_aten/exec_aten.h"|"exec_aten/exec_aten.h"|g' method_meta.h
    sed -i '' 's|"result.h"|"result.h"|g' method_meta.h
    sed -i '' 's|"span.h"|"span.h"|g' method_meta.h
    sed -i '' 's|"tag.h"|"tag.h"|g' method_meta.h
fi

if [ -f error.h ]; then
    sed -i '' 's|"platform/log.h"|"platform/log.h"|g' error.h
fi

echo "✅ ALL include paths fixed successfully!"
echo "📂 Headers are now using relative paths"
