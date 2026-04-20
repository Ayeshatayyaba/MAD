// App.js  — Root Entry Point
import React from 'react';
import { ThemeProvider } from './src/context/ThemeContext';
import { StudentProvider } from './src/context/StudentContext';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    // ThemeProvider wraps everything so all screens get theme via useContext
    <ThemeProvider>
      {/* StudentProvider gives all screens access to student data */}
      <StudentProvider>
        <AppNavigator />
      </StudentProvider>
    </ThemeProvider>
  );
};

export default App;
