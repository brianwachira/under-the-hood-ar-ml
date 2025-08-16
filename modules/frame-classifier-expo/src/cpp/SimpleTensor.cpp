#include "SimpleTensor.h"
#include <cstring>
#include <stdexcept>

namespace torch {
namespace executor {

// SimpleTensor implementation
SimpleTensor::SimpleTensor() 
    : type_(ScalarType::Float), owns_data_(true), external_data_(nullptr) {
    // Default constructor creates an empty tensor
}

SimpleTensor::SimpleTensor(ScalarType type, const std::vector<int64_t>& sizes, void* data)
    : type_(type), sizes_(sizes), external_data_(data), owns_data_(data == nullptr) {
    
    if (owns_data_) {
        // Calculate total size needed
        int64_t total_size = 1;
        for (auto size : sizes) {
            total_size *= size;
        }
        
        // Allocate buffer based on type
        size_t bytes_needed = 0;
        switch (type) {
            case ScalarType::Float:
                bytes_needed = total_size * sizeof(float);
                break;
            case ScalarType::Int:
                bytes_needed = total_size * sizeof(int);
                break;
            case ScalarType::Long:
                bytes_needed = total_size * sizeof(int64_t);
                break;
            case ScalarType::Bool:
                bytes_needed = total_size * sizeof(bool);
                break;
        }
        
        data_buffer_.resize(bytes_needed);
        external_data_ = data_buffer_.data();
    }
}

SimpleTensor::~SimpleTensor() {
    // Cleanup handled by vector
}

void* SimpleTensor::data() const {
    return external_data_;
}

const std::vector<int64_t>& SimpleTensor::sizes() const {
    return sizes_;
}

SimpleTensor::ScalarType SimpleTensor::scalar_type() const {
    return type_;
}

int64_t SimpleTensor::numel() const {
    int64_t total = 1;
    for (auto size : sizes_) {
        total *= size;
    }
    return total;
}

int64_t SimpleTensor::dim() const {
    return static_cast<int64_t>(sizes_.size());
}

float* SimpleTensor::data_float() const {
    if (type_ != ScalarType::Float) {
        throw std::runtime_error("Tensor is not float type");
    }
    return static_cast<float*>(external_data_);
}

int* SimpleTensor::data_int() const {
    if (type_ != ScalarType::Int) {
        throw std::runtime_error("Tensor is not int type");
    }
    return static_cast<int*>(external_data_);
}

// SimpleEValue implementation
SimpleEValue::SimpleEValue() : tag_(Tag::None), int_value_(0), double_value_(0.0), bool_value_(false) {}

SimpleEValue::SimpleEValue(const SimpleTensor& tensor) : tag_(Tag::Tensor), tensor_(tensor), int_value_(0), double_value_(0.0), bool_value_(false) {}

SimpleEValue::SimpleEValue(int64_t value) : tag_(Tag::Int), int_value_(value), double_value_(0.0), bool_value_(false) {}

SimpleEValue::SimpleEValue(double value) : tag_(Tag::Double), int_value_(0), double_value_(value), bool_value_(false) {}

SimpleEValue::SimpleEValue(bool value) : tag_(Tag::Bool), int_value_(0), double_value_(0.0), bool_value_(value) {}

SimpleEValue::SimpleEValue(const std::string& value) : tag_(Tag::String), int_value_(0), double_value_(0.0), bool_value_(false), string_value_(value) {}

SimpleEValue::Tag SimpleEValue::tag() const {
    return tag_;
}

SimpleTensor SimpleEValue::toTensor() const {
    if (tag_ != Tag::Tensor) {
        throw std::runtime_error("EValue is not a tensor");
    }
    return tensor_;
}

int64_t SimpleEValue::toInt() const {
    if (tag_ != Tag::Int) {
        throw std::runtime_error("EValue is not an int");
    }
    return int_value_;
}

double SimpleEValue::toDouble() const {
    if (tag_ != Tag::Double) {
        throw std::runtime_error("EValue is not a double");
    }
    return double_value_;
}

bool SimpleEValue::toBool() const {
    if (tag_ != Tag::Bool) {
        throw std::runtime_error("EValue is not a bool");
    }
    return bool_value_;
}

std::string SimpleEValue::toString() const {
    if (tag_ != Tag::String) {
        throw std::runtime_error("EValue is not a string");
    }
    return string_value_;
}

} // namespace executor
} // namespace torch
