cmake_minimum_required(VERSION 3.18.1)

# Set project name
project(expo-frame-classifier)

# Set C++ standard
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Set source files
set(SOURCES
    src/cpp/ExecutorchWrapper.cpp
    src/cpp/ExecutorchHybridWrapper.cpp
    src/cpp/ExecutorchIntegration.cpp
    src/cpp/SimpleTensor.cpp
    android/src/main/cpp/FrameClassifierHybridJNI.cpp
)

# Create shared library
add_library(${PROJECT_NAME} SHARED ${SOURCES})

# Include directories
target_include_directories(${PROJECT_NAME} PRIVATE
    src/cpp
)

# Link libraries
target_link_libraries(${PROJECT_NAME}
    # Standard libraries
    log
)

# Set output directory
set_target_properties(${PROJECT_NAME} PROPERTIES
    LIBRARY_OUTPUT_DIRECTORY ${CMAKE_CURRENT_BINARY_DIR}/lib
    ARCHIVE_OUTPUT_DIRECTORY ${CMAKE_CURRENT_BINARY_DIR}/lib
)
