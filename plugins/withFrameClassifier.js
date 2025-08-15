const { withDangerousMod } = require('@expo/config-plugins');
const { mergeContents } = require('@expo/config-plugins/build/utils/generateCode');
const fs = require('fs');
const path = require('path');

const withFrameClassifier = (config) => {
  // Handle Android
  config = withDangerousMod(config, [
    'android',
    async (config) => {
      const projectRoot = config.modRequest.projectRoot;
      const androidProjectPath = path.join(projectRoot, 'android');
      
      // Ensure android directory exists
      if (!fs.existsSync(androidProjectPath)) {
        console.log('Android project not found, skipping FrameClassifier integration');
        return config;
      }

      // Add our module to settings.gradle
      const settingsGradlePath = path.join(androidProjectPath, 'settings.gradle');
      if (fs.existsSync(settingsGradlePath)) {
        let settingsGradle = fs.readFileSync(settingsGradlePath, 'utf8');
        
        // Add our module if not already present
        if (!settingsGradle.includes('react-native-frame-classifier')) {
          const moduleInclude = `
include ':react-native-frame-classifier'
project(':react-native-frame-classifier').projectDir = new File(rootProject.projectDir, '../modules')`;
          
          // Add after the rootProject.name line
          if (settingsGradle.includes('rootProject.name')) {
            settingsGradle = settingsGradle.replace(
              'rootProject.name = \'under-the-hood-ar-ml\'',
              `rootProject.name = 'under-the-hood-ar-ml'${moduleInclude}`
            );
          } else {
            // Fallback: add at the end
            settingsGradle += moduleInclude;
          }
          
          fs.writeFileSync(settingsGradlePath, settingsGradle);
          console.log('Added FrameClassifier module to settings.gradle');
        }
      }

      // Add our module to app/build.gradle
      const appBuildGradlePath = path.join(androidProjectPath, 'app', 'build.gradle');
      if (fs.existsSync(appBuildGradlePath)) {
        let appBuildGradle = fs.readFileSync(appBuildGradlePath, 'utf8');
        
        // Add dependency if not already present
        if (!appBuildGradle.includes('react-native-frame-classifier')) {
          const dependency = `
    implementation project(':react-native-frame-classifier')`;
          
          // Find the dependencies block and add our module
          const dependenciesRegex = /dependencies\s*\{/;
          if (dependenciesRegex.test(appBuildGradle)) {
            appBuildGradle = appBuildGradle.replace(
              dependenciesRegex,
              `dependencies {${dependency}`
            );
            
            fs.writeFileSync(appBuildGradlePath, appBuildGradle);
            console.log('Added FrameClassifier dependency to app/build.gradle');
          }
        }
      }

      // Add our package to MainApplication.java
      const mainApplicationPath = path.join(androidProjectPath, 'app', 'src', 'main', 'java', 'com', 'underhoodarml', 'MainApplication.java');
      if (fs.existsSync(mainApplicationPath)) {
        let mainApplication = fs.readFileSync(mainApplicationPath, 'utf8');
        
        // Add import if not present
        if (!mainApplication.includes('import com.framebasedclassifier.FrameClassifierPackage')) {
          const importStatement = `
import com.framebasedclassifier.FrameClassifierPackage;`;
          
          // Find the imports section
          const importsRegex = /import com\.facebook\.react\.ReactPackage;/;
          if (importsRegex.test(mainApplication)) {
            mainApplication = mainApplication.replace(
              importsRegex,
              `import com.facebook.react.ReactPackage;${importStatement}`
            );
          }
          
          // Add to packages list
          if (!mainApplication.includes('new FrameClassifierPackage()')) {
            const packagesRegex = /new MainReactPackage\(\)/;
            if (packagesRegex.test(mainApplication)) {
              mainApplication = mainApplication.replace(
                packagesRegex,
                'new MainReactPackage(),\n        new FrameClassifierPackage()'
              );
            }
          }
          
          fs.writeFileSync(mainApplicationPath, mainApplication);
          console.log('Added FrameClassifier package to MainApplication.java');
        }
      }

      return config;
    },
  ]);

  // Handle iOS
  config = withDangerousMod(config, [
    'ios',
    async (config) => {
      const projectRoot = config.modRequest.projectRoot;
      const iosProjectPath = path.join(projectRoot, 'ios');
      
      // Ensure ios directory exists
      if (!fs.existsSync(iosProjectPath)) {
        console.log('iOS project not found, skipping FrameClassifier integration');
        return config;
      }

      // Copy our Swift files to the iOS project
      const sourceSwiftPath = path.join(projectRoot, 'modules', 'ios', 'FrameClassifier.swift');
      const targetSwiftPath = path.join(iosProjectPath, 'FrameClassifier.swift');
      
      if (fs.existsSync(sourceSwiftPath)) {
        fs.copyFileSync(sourceSwiftPath, targetSwiftPath);
        console.log('Copied FrameClassifier.swift to iOS project');
      }

      // Copy our podspec to the iOS project
      const sourcePodspecPath = path.join(projectRoot, 'modules', 'FrameClassifier.podspec');
      const targetPodspecPath = path.join(iosProjectPath, 'FrameClassifier.podspec');
      
      if (fs.existsSync(sourcePodspecPath)) {
        fs.copyFileSync(sourcePodspecPath, targetPodspecPath);
        console.log('Copied FrameClassifier.podspec to iOS project');
      }

      // Add our pod to Podfile
      const podfilePath = path.join(iosProjectPath, 'Podfile');
      if (fs.existsSync(podfilePath)) {
        let podfile = fs.readFileSync(podfilePath, 'utf8');
        
        // Add our pod if not already present
        if (!podfile.includes('pod \'FrameClassifier\'') && !podfile.includes('pod \'FrameClassifier\'')) {
          const podEntry = `
  pod 'FrameClassifier', :path => '../modules'`;
          
          // Find the target block and add our pod
          const targetRegex = /target 'underhoodarml' do/;
          if (targetRegex.test(podfile)) {
            podfile = podfile.replace(
              targetRegex,
              `target 'underhoodarml' do${podEntry}`
            );
            
            fs.writeFileSync(podfilePath, podfile);
            console.log('Added FrameClassifier pod to Podfile');
          }
        }
      }

      return config;
    },
  ]);

  return config;
};

module.exports = withFrameClassifier;
