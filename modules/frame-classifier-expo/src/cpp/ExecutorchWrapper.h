#ifndef EXECUTORCH_WRAPPER_H
#define EXECUTORCH_WRAPPER_H

#include <string>
#include <vector>
#include <memory>

// Include our simple tensor implementation
#include "SimpleTensor.h"

// Classification result structure
struct ClassificationResult {
    std::string label;
    float confidence;
};

// Main wrapper class for ExecuTorch operations
class ExecutorchWrapper {
public:
    ExecutorchWrapper();
    ~ExecutorchWrapper();
    
    // Initialize the model
    bool initializeModel(const std::string& modelPath);
    
    // Classify an image
    ClassificationResult classifyImage(const std::string& imagePath);
    
    // Check if model is loaded
    bool isModelLoaded() const;
    
    // Get available labels
    std::vector<std::string> getLabels() const;

private:
    // Using our SimpleTensor implementation
    std::unique_ptr<torch::executor::SimpleTensor> model_weights_;
    std::vector<std::string> labels_;
    bool modelLoaded_;
    
    // Helper methods
    bool loadLabels(const std::string& labelsPath);
    std::vector<float> preprocessImage(const std::string& imagePath);
    std::vector<float> runInference(const std::vector<float>& input);
};

// C-style interface for JNI/Swift bridging
extern "C" {
    // Initialize the wrapper
    ExecutorchWrapper* executorch_wrapper_create();
    
    // Destroy the wrapper
    void executorch_wrapper_destroy(ExecutorchWrapper* wrapper);
    
    // Initialize model
    bool executorch_wrapper_init_model(ExecutorchWrapper* wrapper, const char* modelPath);
    
    // Classify image
    bool executorch_wrapper_classify_image(
        ExecutorchWrapper* wrapper, 
        const char* imagePath, 
        char* label, 
        int labelSize, 
        float* confidence
    );
}

#endif // EXECUTORCH_WRAPPER_H
