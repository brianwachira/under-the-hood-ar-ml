#!/bin/bash

# Script to fix broken include statements
set -e

echo "🔧 Fixing broken include statements..."

cd third_party/executorch/include

# Fix broken include statements in exec_aten.h
echo "📝 Fixing exec_aten.h includes..."

# Fix the broken include statements
sed -i '' 's|#include "tensor_shape_dynamism.h>|#include "tensor_shape_dynamism.h"|g' exec_aten/exec_aten.h
sed -i '' 's|#include "array_ref.h>|#include "array_ref.h"|g' exec_aten/exec_aten.h
sed -i '' 's|#include "portable_type/bfloat16.h>|#include "portable_type/bfloat16.h"|g' exec_aten/exec_aten.h
sed -i '' 's|#include "portable_type/complex.h>|#include "portable_type/complex.h"|g' exec_aten/exec_aten.h
sed -i '' 's|#include "portable_type/device.h>|#include "portable_type/device.h"|g' exec_aten/exec_aten.h
sed -i '' 's|#include "portable_type/half.h>|#include "portable_type/half.h"|g' exec_aten/exec_aten.h
sed -i '' 's|#include "portable_type/optional.h>|#include "portable_type/optional.h"|g' exec_aten/exec_aten.h
sed -i '' 's|#include "portable_type/qint_types.h>|#include "portable_type/qint_types.h"|g' exec_aten/exec_aten.h
sed -i '' 's|#include "portable_type/scalar.h>|#include "portable_type/scalar.h"|g' exec_aten/exec_aten.h
sed -i '' 's|#include "portable_type/scalar_type.h>|#include "portable_type/scalar_type.h"|g' exec_aten/exec_aten.h
sed -i '' 's|#include "portable_type/string_view.h>|#include "portable_type/string_view.h"|g' exec_aten/exec_aten.h
sed -i '' 's|#include "portable_type/tensor.h>|#include "portable_type/tensor.h"|g' exec_aten/exec_aten.h
sed -i '' 's|#include "portable_type/tensor_options.h>|#include "portable_type/tensor_options.h"|g' exec_aten/exec_aten.h

echo "✅ Broken include statements fixed successfully!"
