cmake_minimum_required(VERSION 3.18.1)

project(FrameClassifier)

# Set C++ standard
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Find React Native and Nitro Modules
find_package(ReactAndroid REQUIRED CONFIG)
find_package(NitroModules REQUIRED CONFIG)

# Create the library
add_library(FrameClassifier SHARED
    cpp/FrameClassifier.cpp
    cpp/FrameClassifierRegistry.cpp
)

# Link libraries
target_link_libraries(FrameClassifier
    ReactAndroid::jsi
    NitroModules::HybridObject
)

# Include directories
target_include_directories(FrameClassifier PRIVATE
    cpp
    ${NITRO_MODULES_INCLUDE_DIRS}
)
