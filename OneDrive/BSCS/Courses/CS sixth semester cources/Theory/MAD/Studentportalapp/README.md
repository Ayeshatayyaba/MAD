# 📱 Student Portal App — Midterm Project
## React Native | Frontend Mobile App

---

## 📁 Folder Structure

```
StudentPortalApp/
├── App.js                          ← Root entry point
├── src/
│   ├── screens/
│   │   ├── AuthScreen.js           ← Login + Signup
│   │   ├── HomeScreen.js           ← Dashboard
│   │   ├── EditProfileScreen.js    ← Edit student info
│   │   ├── SettingsScreen.js       ← Theme, Logout, Reset
│   │   └── EnrolledCoursesScreen.js← 7 Courses card list
│   ├── context/
│   │   ├── ThemeContext.js         ← Dark/Light global theme
│   │   └── StudentContext.js       ← Global student data
│   ├── navigation/
│   │   ├── AppNavigator.js         ← Root Stack Navigator
│   │   └── MainTabNavigator.js     ← Bottom Tab Navigator
│   └── styles/
│       └── globalStyles.js         ← Shared styles
```

---

## ⚙️ Setup Commands (Run in CMD)

### Step 1 — Create project
```bash
npx react-native init StudentPortalApp
cd StudentPortalApp
```

### Step 2 — Install packages
```bash
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context
npm install @react-native-async-storage/async-storage
npm install react-native-vector-icons
```

### Step 3 — Create folder structure (CMD)
```bash
mkdir src src\screens src\context src\navigation src\styles src\assets
```

### Step 4 — Copy all provided source files into the respective folders

### Step 5 — Run the app
```bash
npx react-native run-android
# or
npx react-native run-ios
```

---

## ✅ Concepts Used (as per requirements)

| Concept | Where Used |
|---|---|
| Stack Navigation | AppNavigator.js |
| Bottom Tab Navigation | MainTabNavigator.js (NESTED inside stack) |
| useState | AuthScreen, EditProfileScreen |
| useEffect | HomeScreen (greeting), SettingsScreen (storage size), ThemeContext (load theme) |
| useContext | All screens — StudentContext, ThemeContext |
| Callbacks | onPress handlers, handleCoursePress passed to CourseCard |
| Async/Await | handleSave in EditProfile, handleAuth in Auth |
| Promise Chaining | handleSaveChaining in EditProfileScreen |
| Promises | updateStudent() returns a Promise |
| AsyncStorage | Login session, student data, theme preference, reset |
| Component Structure | CourseCard, StatCard, Field, SettingRow — all reusable |
| Global Styles | globalStyles.js used across all screens |
| Internal Styles | StyleSheet.create in every screen file |
| StatusBar | All screens |
| Icons | Ionicons from react-native-vector-icons |
| TouchableOpacity | All buttons and clickable items |
| Switch | Theme toggle in Home + Settings |
| Dark/Light Theme | All screens respond to ThemeContext |
