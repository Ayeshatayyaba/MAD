@echo off
echo ========================================
echo  Student Portal App - Project Setup
echo ========================================

:: Step 1: Create React Native App
call npx react-native init StudentPortalApp --template react-native-template-typescript
cd StudentPortalApp

:: Step 2: Install all dependencies
echo Installing dependencies...
call npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
call npm install react-native-screens react-native-safe-area-context
call npm install @react-native-async-storage/async-storage
call npm install react-native-vector-icons
call npm install @expo-google-fonts/poppins expo-font

:: Step 3: Create folder structure
echo Creating folder structure...

mkdir src
mkdir src\screens
mkdir src\context
mkdir src\components
mkdir src\navigation
mkdir src\styles
mkdir src\assets

:: Step 4: Create placeholder files
echo. > src\screens\AuthScreen.js
echo. > src\screens\HomeScreen.js
echo. > src\screens\EditProfileScreen.js
echo. > src\screens\SettingsScreen.js
echo. > src\screens\EnrolledCoursesScreen.js
echo. > src\context\StudentContext.js
echo. > src\context\ThemeContext.js
echo. > src\navigation\AppNavigator.js
echo. > src\navigation\HomeTabNavigator.js
echo. > src\styles\globalStyles.js

echo ========================================
echo  Setup Complete! Now copy source files.
echo ========================================
pause
