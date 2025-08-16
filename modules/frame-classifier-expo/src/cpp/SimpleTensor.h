#pragma once

#include <vector>
#include <memory>
#include <cstdint>
#include <string>

namespace torch {
namespace executor {

// Simple tensor implementation to avoid complex header dependencies
class SimpleTensor {
public:
    enum class ScalarType {
        Float,
        Int,
        Long,
        Bool
    };

    SimpleTensor();
    SimpleTensor(ScalarType type, const std::vector<int64_t>& sizes, void* data = nullptr);
    ~SimpleTensor();

    // Basic tensor operations
    void* data() const;
    const std::vector<int64_t>& sizes() const;
    ScalarType scalar_type() const;
    int64_t numel() const;
    int64_t dim() const;

    // Data access
    float* data_float() const;
    int* data_int() const;

private:
    ScalarType type_;
    std::vector<int64_t> sizes_;
    std::vector<uint8_t> data_buffer_;
    void* external_data_;
    bool owns_data_;
};

// Simple EValue implementation
class SimpleEValue {
public:
    enum class Tag {
        None,
        Tensor,
        Int,
        Double,
        Bool,
        String
    };

    SimpleEValue();
    SimpleEValue(const SimpleTensor& tensor);
    SimpleEValue(int64_t value);
    SimpleEValue(double value);
    SimpleEValue(bool value);
    SimpleEValue(const std::string& value);

    Tag tag() const;
    SimpleTensor toTensor() const;
    int64_t toInt() const;
    double toDouble() const;
    bool toBool() const;
    std::string toString() const;

private:
    Tag tag_;
    SimpleTensor tensor_;
    int64_t int_value_;
    double double_value_;
    bool bool_value_;
    std::string string_value_;
};

} // namespace executor
} // namespace torch
