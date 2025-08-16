package expo.modules.frameclassifier

import android.content.Context
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.Promise
import java.io.File

class FrameClassifierModule : Module() {
  // Hybrid wrapper pointer
  private var hybridWrapperPtr: Long = 0L
  private var currentBackend: Int = 2 // Default to Hybrid (2)
  
  // Backend constants
  companion object {
    init {
      System.loadLibrary("expo-frame-classifier")
    }
    
    const val BACKEND_SIMPLE = 0
    const val BACKEND_EXECUTORCH = 1
    const val BACKEND_HYBRID = 2
  }

  // Native method declarations
  private external fun executorchHybridWrapperCreate(backend: Int): Long
  private external fun executorchHybridWrapperDestroy(wrapperPtr: Long)
  private external fun executorchHybridWrapperInitModel(wrapperPtr: Long, modelPath: String): Boolean
  private external fun executorchHybridWrapperClassifyImage(
    wrapperPtr: Long,
    imagePath: String,
    label: ByteArray,
    labelSize: Int,
    confidence: FloatArray,
    modelType: ByteArray,
    modelTypeSize: Int
  ): Boolean

  override fun definition() = ModuleDefinition {
    Name("FrameClassifier")

    // Initialize the hybrid wrapper
    AsyncFunction("initializeHybridWrapper") { backend: Int, promise: Promise ->
      try {
        println("=== INITIALIZATION START ===")
        println("Backend requested: $backend")
        println("Current wrapper pointer: $hybridWrapperPtr")
        
        // Clean up previous wrapper if exists
        if (hybridWrapperPtr != 0L) {
          println("Cleaning up previous wrapper...")
          executorchHybridWrapperDestroy(hybridWrapperPtr)
          hybridWrapperPtr = 0L
        }
        
        // Create new wrapper with specified backend
        println("Creating new wrapper...")
        hybridWrapperPtr = executorchHybridWrapperCreate(backend)
        currentBackend = backend
        println("New wrapper pointer: $hybridWrapperPtr")
        
        if (hybridWrapperPtr != 0L) {
          println("✅ Initialization successful!")
          promise.resolve(mapOf(
            "success" to true,
            "backend" to backend,
            "message" to "Hybrid wrapper initialized successfully"
          ))
        } else {
          println("❌ Initialization failed - wrapper pointer is 0")
          promise.reject("INIT_ERROR", "Failed to create hybrid wrapper", null)
        }
      } catch (e: Exception) {
        println("❌ Initialization exception: ${e.message}")
        e.printStackTrace()
        promise.reject("INIT_ERROR", "Exception during initialization: ${e.message}", e)
      }
    }

    // Load model with hybrid wrapper
    AsyncFunction("loadModelHybrid") { modelPath: String, promise: Promise ->
      try {
        println("=== MODEL LOADING START ===")
        println("Model path: $modelPath")
        println("Wrapper pointer: $hybridWrapperPtr")
        
        if (hybridWrapperPtr == 0L) {
          println("❌ Wrapper not initialized!")
          promise.reject("NOT_INITIALIZED", "Hybrid wrapper not initialized", null)
          return@AsyncFunction
        }
        
        // For testing purposes, we don't require the model file to exist
        // The C++ code will create a simulated model
        println("Calling native model loading function...")
        val success = executorchHybridWrapperInitModel(hybridWrapperPtr, modelPath)
        println("Native function returned: $success")
        
        if (success) {
          println("✅ Model loading successful!")
          promise.resolve(mapOf(
            "success" to true,
            "modelPath" to modelPath,
            "message" to "Model loaded successfully"
          ))
        } else {
          println("❌ Model loading failed - native function returned false")
          promise.reject("LOAD_ERROR", "Failed to load model", null)
        }
      } catch (e: Exception) {
        println("❌ Model loading exception: ${e.message}")
        e.printStackTrace()
        promise.reject("LOAD_ERROR", "Exception during model loading: ${e.message}", e)
      }
    }

    // Classify image with hybrid wrapper
    AsyncFunction("classifyImageHybrid") { imagePath: String, promise: Promise ->
      try {
        if (hybridWrapperPtr == 0L) {
          promise.reject("NOT_INITIALIZED", "Hybrid wrapper not initialized", null)
          return@AsyncFunction
        }
        
        // Check if image file exists
        val imageFile = File(imagePath)
        if (!imageFile.exists()) {
          promise.reject("IMAGE_NOT_FOUND", "Image file not found: $imagePath", null)
          return@AsyncFunction
        }
        
        // Prepare buffers for results
        val labelBuffer = ByteArray(256)
        val confidenceBuffer = FloatArray(1)
        val modelTypeBuffer = ByteArray(64)
        
        val success = executorchHybridWrapperClassifyImage(
          hybridWrapperPtr,
          imagePath,
          labelBuffer,
          labelBuffer.size,
          confidenceBuffer,
          modelTypeBuffer,
          modelTypeBuffer.size
        )
        
        if (success) {
          val label = String(labelBuffer).trim('\u0000')
          val confidence = confidenceBuffer[0]
          val modelType = String(modelTypeBuffer).trim('\u0000')
          
          promise.resolve(mapOf(
            "success" to true,
            "label" to label,
            "confidence" to confidence,
            "modelType" to modelType,
            "backend" to currentBackend
          ))
        } else {
          promise.reject("CLASSIFICATION_ERROR", "Image classification failed", null)
        }
      } catch (e: Exception) {
        promise.reject("CLASSIFICATION_ERROR", "Exception during classification: ${e.message}", e)
      }
    }

    // Switch backend
    AsyncFunction("switchBackend") { newBackend: Int, promise: Promise ->
      try {
        if (hybridWrapperPtr != 0L) {
          executorchHybridWrapperDestroy(hybridWrapperPtr)
        }
        
        hybridWrapperPtr = executorchHybridWrapperCreate(newBackend)
        currentBackend = newBackend
        
        if (hybridWrapperPtr != 0L) {
          promise.resolve(mapOf(
            "success" to true,
            "newBackend" to newBackend,
            "message" to "Backend switched successfully"
          ))
        } else {
          promise.reject("SWITCH_ERROR", "Failed to switch backend", null)
        }
      } catch (e: Exception) {
        promise.reject("SWITCH_ERROR", "Exception during backend switch: ${e.message}", e)
      }
    }

    // Get current backend
    Function("getCurrentBackend") {
      currentBackend
    }

    // Get available backends
    Function("getAvailableBackends") {
      mapOf(
        "simple" to BACKEND_SIMPLE,
        "executorch" to BACKEND_EXECUTORCH,
        "hybrid" to BACKEND_HYBRID
      )
    }

    // Cleanup
    Function("cleanup") {
      if (hybridWrapperPtr != 0L) {
        executorchHybridWrapperDestroy(hybridWrapperPtr)
        hybridWrapperPtr = 0L
      }
    }

    // Legacy functions for backward compatibility
    AsyncFunction("classifyImage") { imagePath: String, promise: Promise ->
      try {
        if (hybridWrapperPtr == 0L) {
          promise.reject("NOT_INITIALIZED", "Hybrid wrapper not initialized", null)
          return@AsyncFunction
        }
        
        // Check if image file exists
        val imageFile = File(imagePath)
        if (!imageFile.exists()) {
          promise.reject("IMAGE_NOT_FOUND", "Image file not found: $imagePath", null)
          return@AsyncFunction
        }
        
        // Prepare buffers for results
        val labelBuffer = ByteArray(256)
        val confidenceBuffer = FloatArray(1)
        val modelTypeBuffer = ByteArray(64)
        
        val success = executorchHybridWrapperClassifyImage(
          hybridWrapperPtr,
          imagePath,
          labelBuffer,
          labelBuffer.size,
          confidenceBuffer,
          modelTypeBuffer,
          modelTypeBuffer.size
        )
        
        if (success) {
          val label = String(labelBuffer).trim('\u0000')
          val confidence = confidenceBuffer[0]
          val modelType = String(modelTypeBuffer).trim('\u0000')
          
          promise.resolve(mapOf(
            "success" to true,
            "label" to label,
            "confidence" to confidence,
            "modelType" to modelType,
            "backend" to currentBackend
          ))
        } else {
          promise.reject("CLASSIFICATION_ERROR", "Image classification failed", null)
        }
      } catch (e: Exception) {
        promise.reject("CLASSIFICATION_ERROR", "Exception during classification: ${e.message}", e)
      }
    }

    AsyncFunction("loadModel") { modelPath: String, promise: Promise ->
      try {
        if (hybridWrapperPtr == 0L) {
          promise.reject("NOT_INITIALIZED", "Hybrid wrapper not initialized", null)
          return@AsyncFunction
        }
        
        // Check if model file exists
        val modelFile = File(modelPath)
        if (!modelFile.exists()) {
          promise.reject("MODEL_NOT_FOUND", "Model file not found: $modelPath", null)
          return@AsyncFunction
        }
        
        val success = executorchHybridWrapperInitModel(hybridWrapperPtr, modelPath)
        
        if (success) {
          promise.resolve(mapOf(
            "success" to true,
            "modelPath" to modelPath,
            "message" to "Model loaded successfully"
          ))
        } else {
          promise.reject("LOAD_ERROR", "Failed to load model", null)
        }
      } catch (e: Exception) {
        promise.reject("LOAD_ERROR", "Exception during model loading: ${e.message}", e)
      }
    }
  }
}
