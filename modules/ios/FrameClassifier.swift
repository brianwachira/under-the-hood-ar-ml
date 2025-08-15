import Foundation
import React

@objc(FrameClassifier)
class FrameClassifier: NSObject {
  
  @objc
  func classify(_ uri: String, resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
    // TODO: Implement actual ExecuTorch inference
    // For now, return mock classification results
    
    DispatchQueue.global(qos: .userInitiated).async {
      // Simulate processing time
      Thread.sleep(forTimeInterval: 0.1)
      
      // Create a mock classification result
      let mockLabels = ["person", "car", "dog", "cat", "building", "tree", "food", "object"]
      let randomLabel = mockLabels[Int.random(in: 0..<mockLabels.count)]
      let randomConfidence = 0.7 + Double.random(in: 0..<0.25) // 0.7 to 0.95
      
      let mockResult: [String: Any] = [
        "label": randomLabel,
        "confidence": randomConfidence
      ]
      
      DispatchQueue.main.async {
        resolver(mockResult)
      }
    }
  }
  
  @objc
  static func requiresMainQueueSetup() -> Bool {
    return false
  }
}
