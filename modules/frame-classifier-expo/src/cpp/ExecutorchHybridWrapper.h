#pragma once

#include <string>
#include <vector>
#include <memory>
#include <unordered_map>

// Include our working SimpleTensor for now
#include "SimpleTensor.h"

// Include our minimal ExecuTorch integration
#include "ExecutorchIntegration.h"

// Classification result structure
struct ClassificationResult {
    std::string label;
    float confidence;
    std::string model_type; // "simple", "executorch", or "hybrid"
};

// Hybrid wrapper that can use both SimpleTensor and real ExecuTorch
class ExecutorchHybridWrapper {
public:
    enum class Backend {
        Simple,      // Use our SimpleTensor implementation
        ExecuTorch,  // Use real ExecuTorch
        Hybrid       // Use both (fallback strategy)
    };

    ExecutorchHybridWrapper(Backend backend = Backend::Hybrid);
    ~ExecutorchHybridWrapper();
    
    // Initialize the model
    bool initializeModel(const std::string& modelPath);
    
    // Classify an image
    ClassificationResult classifyImage(const std::string& imagePath);
    
    // Check if model is loaded
    bool isModelLoaded() const;
    
    // Get available labels
    std::vector<std::string> getLabels() const;
    
    // Get current backend
    Backend getBackend() const;
    
    // Switch backend
    bool switchBackend(Backend newBackend);

private:
    Backend current_backend_;
    std::vector<std::string> labels_;
    bool modelLoaded_;
    
    // SimpleTensor backend
    std::unique_ptr<torch::executor::SimpleTensor> simple_model_weights_;
    
    // Real ExecuTorch backend using our minimal integration
    std::unique_ptr<torch::executor::ExecutorchIntegration> executorch_integration_;
    
    // Helper methods
    bool loadLabels(const std::string& labelsPath);
    std::vector<float> preprocessImage(const std::string& imagePath);
    
    // Backend-specific inference methods
    std::vector<float> runInferenceSimple(const std::vector<float>& input);
    std::vector<float> runInferenceExecutorch(const std::vector<float>& input);
    std::vector<float> runInferenceHybrid(const std::vector<float>& input);
    
    // Model loading methods
    bool loadModelSimple(const std::string& modelPath);
    bool loadModelExecutorch(const std::string& modelPath);
    
    // Utility methods
    void logBackendInfo() const;
    std::string backendToString(Backend backend) const;
};

// C-style interface for JNI/Swift bridging
extern "C" {
    // Initialize the wrapper
    ExecutorchHybridWrapper* executorch_hybrid_wrapper_create(int backend);
    
    // Destroy the wrapper
    void executorch_hybrid_wrapper_destroy(ExecutorchHybridWrapper* wrapper);
    
    // Initialize model
    bool executorch_hybrid_wrapper_init_model(ExecutorchHybridWrapper* wrapper, const char* modelPath);
    
    // Classify image
    bool executorch_hybrid_wrapper_classify_image(
        ExecutorchHybridWrapper* wrapper, 
        const char* imagePath, 
        char* label, 
        int labelSize, 
        float* confidence,
        char* modelType,
        int modelTypeSize
    );
    
    // Switch backend
    bool executorch_hybrid_wrapper_switch_backend(ExecutorchHybridWrapper* wrapper, int newBackend);
}
