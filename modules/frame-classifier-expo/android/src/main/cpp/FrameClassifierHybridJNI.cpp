#include <jni.h>
#include <string>
#include "ExecutorchHybridWrapper.h"

extern "C" {

// JNI function to create hybrid ExecuTorch wrapper
JNIEXPORT jlong JNICALL
Java_expo_modules_frameclassifier_FrameClassifierModule_executorchHybridWrapperCreate(
    JNIEnv *env, jobject thiz, jint backend) {
    ExecutorchHybridWrapper* wrapper = executorch_hybrid_wrapper_create(backend);
    return reinterpret_cast<jlong>(wrapper);
}

// JNI function to destroy hybrid ExecuTorch wrapper
JNIEXPORT void JNICALL
Java_expo_modules_frameclassifier_FrameClassifierModule_executorchHybridWrapperDestroy(
    JNIEnv *env, jobject thiz, jlong wrapperPtr) {
    if (wrapperPtr != 0) {
        ExecutorchHybridWrapper* wrapper = reinterpret_cast<ExecutorchHybridWrapper*>(wrapperPtr);
        executorch_hybrid_wrapper_destroy(wrapper);
    }
}

// JNI function to initialize model with hybrid wrapper
JNIEXPORT jboolean JNICALL
Java_expo_modules_frameclassifier_FrameClassifierModule_executorchHybridWrapperInitModel(
    JNIEnv *env, jobject thiz, jlong wrapperPtr, jstring modelPath) {
    if (wrapperPtr == 0) {
        return JNI_FALSE;
    }

    ExecutorchHybridWrapper* wrapper = reinterpret_cast<ExecutorchHybridWrapper*>(wrapperPtr);
    const char* path = env->GetStringUTFChars(modelPath, nullptr);

    bool result = executorch_hybrid_wrapper_init_model(wrapper, path);

    env->ReleaseStringUTFChars(modelPath, path);
    return result ? JNI_TRUE : JNI_FALSE;
}

// JNI function to classify image with hybrid wrapper
JNIEXPORT jboolean JNICALL
Java_expo_modules_frameclassifier_FrameClassifierModule_executorchHybridWrapperClassifyImage(
    JNIEnv *env, jobject thiz, jlong wrapperPtr, jstring imagePath,
    jbyteArray label, jint labelSize, jfloatArray confidence,
    jbyteArray modelType, jint modelTypeSize) {
    
    if (wrapperPtr == 0) {
        return JNI_FALSE;
    }

    ExecutorchHybridWrapper* wrapper = reinterpret_cast<ExecutorchHybridWrapper*>(wrapperPtr);
    const char* path = env->GetStringUTFChars(imagePath, nullptr);

    // Get label buffer
    jbyte* labelBuffer = env->GetByteArrayElements(label, nullptr);

    // Get confidence buffer
    jfloat* confidenceBuffer = env->GetFloatArrayElements(confidence, nullptr);

    // Get model type buffer
    jbyte* modelTypeBuffer = env->GetByteArrayElements(modelType, nullptr);

    // Call C++ hybrid wrapper
    bool result = executorch_hybrid_wrapper_classify_image(
        wrapper, path,
        reinterpret_cast<char*>(labelBuffer),
        labelSize,
        confidenceBuffer,
        reinterpret_cast<char*>(modelTypeBuffer),
        modelTypeSize
    );

    // Release string
    env->ReleaseStringUTFChars(imagePath, path);

    // Commit changes back to Java arrays
    env->ReleaseByteArrayElements(label, labelBuffer, 0);
    env->ReleaseFloatArrayElements(confidence, confidenceBuffer, 0);
    env->ReleaseByteArrayElements(modelType, modelTypeBuffer, 0);

    return result ? JNI_TRUE : JNI_FALSE;
}

// JNI function to switch backend
JNIEXPORT jboolean JNICALL
Java_expo_modules_frameclassifier_FrameClassifierModule_executorchHybridWrapperSwitchBackend(
    JNIEnv *env, jobject thiz, jlong wrapperPtr, jint newBackend) {
    if (wrapperPtr == 0) {
        return JNI_FALSE;
    }

    ExecutorchHybridWrapper* wrapper = reinterpret_cast<ExecutorchHybridWrapper*>(wrapperPtr);
    bool result = executorch_hybrid_wrapper_switch_backend(wrapper, newBackend);
    return result ? JNI_TRUE : JNI_FALSE;
}

} // extern "C"
