#include "FrameClassifier.hpp"
#include <NitroModules/HybridObjectRegistry.hpp>

extern "C" {

// This function will be called when the library is loaded
__attribute__((constructor))
void registerFrameClassifier() {
    HybridObjectRegistry::registerHybridObjectConstructor(
        "FrameClassifier",
        []() -> std::shared_ptr<HybridObject> {
            return std::make_shared<FrameClassifier>();
        }
    );
}

}
