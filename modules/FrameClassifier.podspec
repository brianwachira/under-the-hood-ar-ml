require 'json'

package = JSON.parse(File.read(File.join(__dir__, 'package.json')))

Pod::Spec.new do |spec|
  spec.name         = package['name']
  spec.version      = package['version']
  spec.summary      = package['description']
  spec.homepage     = package['homepage']
  spec.license      = package['license']
  spec.author       = package['author']
  spec.platform     = :ios, "13.0"
  spec.source       = { :git => "https://github.com/facebook/react-native.git", :tag => "#{spec.version}" }

  spec.source_files = "ios/*.{h,m,mm,swift}"
  spec.requires_arc = true

  spec.dependency "React-Core"
  spec.dependency "React-RCTFabric"
  spec.dependency "React-RCTImage"
  spec.dependency "React-RCTLinking"
  spec.dependency "React-RCTNetwork"
  spec.dependency "React-RCTSettings"
  spec.dependency "React-RCTText"
  spec.dependency "React-RCTVibration"
  spec.dependency "React-Core/DevSupport"
  spec.dependency "React-Core/RCTWebSocket"
  spec.dependency "React-cxxreact"
  spec.dependency "React-jsi"
  spec.dependency "React-jsiexecutor"
  spec.dependency "React-jsinspector"
  spec.dependency "React-callinvoker"
  spec.dependency "React-runtimeexecutor"
  spec.dependency "React-perflogger"
  spec.dependency "React-logger"
  spec.dependency "ReactCommon/turbomodule/core"
  spec.dependency "Yoga"
  spec.dependency "glog"
end
