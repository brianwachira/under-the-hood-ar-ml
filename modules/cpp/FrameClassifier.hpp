#pragma once

#include <NitroModules/HybridObject.hpp>
#include <string>

using namespace margelo::nitro;

class FrameClassifier: public HybridObject {
public:
    explicit FrameClassifier(): HybridObject(TAG) {}

public:
    // Method to classify an image
    std::string classify(const std::string& uri);

public:
    void loadHybridMethods() override {
        // Call base method to make sure we properly inherit `toString()` and `equals()`
        HybridObject::loadHybridMethods();
        // Register the classify method
        registerHybrids(this, [](Prototype& prototype) {
            prototype.registerHybridMethod("classify", &FrameClassifier::classify);
        });
    }

private:
    static constexpr auto TAG = "FrameClassifier";
};
