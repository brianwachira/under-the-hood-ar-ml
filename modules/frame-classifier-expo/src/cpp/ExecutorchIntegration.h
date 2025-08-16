#pragma once

#include <string>
#include <vector>
#include <memory>
#include <cstdint>

// Forward declarations for minimal ExecuTorch types
namespace torch {
namespace executor {

// Minimal tensor representation
struct MinimalTensor {
    enum class ScalarType {
        Float = 0,
        Int = 1,
        Long = 2,
        Bool = 3
    };
    
    ScalarType scalar_type;
    std::vector<int64_t> sizes;
    void* data;
    size_t numel;
    
    MinimalTensor(ScalarType type, const std::vector<int64_t>& dims, void* ptr = nullptr);
    ~MinimalTensor();
    
    // Data access
    float* data_float() const;
    int* data_int() const;
    int64_t* data_long() const;
    bool* data_bool() const;
    
    // Utility methods
    bool is_contiguous() const;
    size_t element_size() const;
};

// Minimal program representation
struct MinimalProgram {
    std::string model_path;
    std::vector<MinimalTensor> inputs;
    std::vector<MinimalTensor> outputs;
    std::vector<MinimalTensor> weights;
    bool is_loaded;
    
    MinimalProgram();
    ~MinimalProgram();
    
    // Model operations
    bool load_from_file(const std::string& path);
    bool execute(const std::vector<MinimalTensor>& input_tensors, 
                 std::vector<MinimalTensor>& output_tensors);
    
    // Utility methods
    std::vector<std::string> get_input_names() const;
    std::vector<std::string> get_output_names() const;
    bool validate_input_shapes(const std::vector<MinimalTensor>& inputs) const;
};

// Minimal memory allocator
struct MinimalMemoryAllocator {
    size_t total_allocated;
    size_t peak_allocated;
    
    MinimalMemoryAllocator();
    ~MinimalMemoryAllocator();
    
    // Memory operations
    void* allocate(size_t size);
    void deallocate(void* ptr);
    void reset();
    
    // Statistics
    size_t get_total_allocated() const;
    size_t get_peak_allocated() const;
};

// ExecuTorch integration manager
class ExecutorchIntegration {
public:
    ExecutorchIntegration();
    ~ExecutorchIntegration();
    
    // Core functionality
    bool initialize();
    bool load_model(const std::string& model_path);
    bool run_inference(const std::vector<float>& input_data, 
                      const std::vector<int64_t>& input_shape,
                      std::vector<float>& output_data);
    
    // Model information
    bool is_model_loaded() const;
    std::vector<int64_t> get_input_shape() const;
    std::vector<int64_t> get_output_shape() const;
    size_t get_num_inputs() const;
    size_t get_num_outputs() const;
    
    // Error handling
    std::string get_last_error() const;
    void clear_error();

private:
    std::unique_ptr<MinimalProgram> program_;
    std::unique_ptr<MinimalMemoryAllocator> allocator_;
    std::string last_error_;
    bool initialized_;
    
    // Helper methods
    bool validate_input_data(const std::vector<float>& data, 
                           const std::vector<int64_t>& shape) const;
    std::vector<float> preprocess_input(const std::vector<float>& raw_data,
                                      const std::vector<int64_t>& shape) const;
    std::vector<float> postprocess_output(const std::vector<float>& raw_output) const;
};

} // namespace executor
} // namespace torch
