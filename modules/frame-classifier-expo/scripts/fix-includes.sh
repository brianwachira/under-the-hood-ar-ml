#!/bin/bash

# Script to fix ExecuTorch header include paths
set -e

echo "🔧 Fixing ExecuTorch header include paths..."

cd third_party/executorch/include

# Fix common include patterns
echo "📝 Updating include paths..."

# Fix evalue.h
sed -i '' 's|<executorch/runtime/core/exec_aten/exec_aten.h>|"exec_aten/exec_aten.h"|g' evalue.h
sed -i '' 's|<executorch/runtime/core/tag.h>|"tag.h"|g' evalue.h
sed -i '' 's|<executorch/runtime/platform/assert.h>|"platform/assert.h"|g' evalue.h

# Fix program.h
sed -i '' 's|<executorch/runtime/core/data_loader.h>|"data_loader.h"|g' program.h
sed -i '' 's|<executorch/runtime/core/error.h>|"error.h"|g' program.h
sed -i '' 's|<executorch/runtime/core/event_tracer.h>|"event_tracer.h"|g' program.h
sed -i '' 's|<executorch/runtime/core/freeable_buffer.h>|"freeable_buffer.h"|g' program.h
sed -i '' 's|<executorch/runtime/core/result.h>|"result.h"|g' program.h
sed -i '' 's|<executorch/runtime/executor/memory_manager.h>|"memory_manager.h"|g' program.h
sed -i '' 's|<executorch/runtime/executor/method.h>|"method.h"|g' program.h
sed -i '' 's|<executorch/runtime/executor/method_meta.h>|"method_meta.h"|g' program.h
sed -i '' 's|<executorch/runtime/platform/compiler.h>|"platform/compiler.h"|g' program.h

# Fix method.h if it exists
if [ -f method.h ]; then
    sed -i '' 's|<executorch/runtime/core/|"|g' method.h
    sed -i '' 's|<executorch/runtime/executor/|"|g' method.h
fi

# Fix memory_allocator.h if it exists
if [ -f memory_allocator.h ]; then
    sed -i '' 's|<executorch/runtime/core/|"|g' memory_allocator.h
    sed -i '' 's|<executorch/runtime/executor/|"|g' memory_allocator.h
fi

echo "✅ Include paths fixed successfully!"
echo "📂 Headers are now using relative paths"
