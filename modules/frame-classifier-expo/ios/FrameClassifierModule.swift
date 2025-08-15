import ExpoModulesCore

public class FrameClassifierModule: Module {
  // Each module class must implement the definition function. The definition consists of components
  // that describes the module's functionality and behavior.
  // See https://docs.expo.dev/modules/module-api for more details about available components.
  public func definition() -> ModuleDefinition {
    // Sets the name of the module that JavaScript code will use to refer to the module. Takes a string as an argument.
    // Can be inferred from module's class name, but it's recommended to set it explicitly for clarity.
    // The module will be accessible from `requireNativeModule('FrameClassifier')` in JavaScript.
    Name("FrameClassifier")

    // Sets constant properties on the module. Can take a dictionary or a closure that returns a dictionary.
    Constants([
      "PI": Double.pi
    ])

    // Defines event names that the module can send to JavaScript.
    Events("onChange")

    // Defines a JavaScript synchronous function that runs the native code on the JavaScript thread.
    Function("hello") {
      return "Hello world! 👋"
    }

    // Defines a JavaScript function that always returns a Promise and whose native code
    // is by default dispatched on the different thread than the JavaScript runtime runs on.
    AsyncFunction("classifyAsync") { (uri: String) in
      // TODO: Implement actual ExecuTorch inference here
      // For now, return mock classification results
      
      // Simulate processing time
      try await Task.sleep(nanoseconds: 100_000_000) // 100ms
      
      // Create a mock classification result
      let mockLabels = ["person", "car", "dog", "cat", "building", "tree", "food", "object"]
      let randomLabel = mockLabels.randomElement() ?? "object"
      let randomConfidence = Double.random(in: 0.7...0.95)
      
      return [
        "label": randomLabel,
        "confidence": randomConfidence
      ]
    }

    // Enables the module to be used as a native view. Definition components that are accepted as part of the
    // view definition: Prop, Events.
    View(FrameClassifierView.self) {
      // Defines a setter for the `url` prop.
      Prop("url") { (view: FrameClassifierView, url: URL) in
        if view.webView.url != url {
          view.webView.load(URLRequest(url: url))
        }
      }

      Events("onLoad")
    }
  }
}
