// src/navigation/AppNavigator.js
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { StudentContext } from '../context/StudentContext';
import AuthScreen from '../screens/AuthScreen';
import MainTabNavigator from './MainTabNavigator';
import EditProfileScreen from '../screens/EditProfileScreen';
import EnrolledCoursesScreen from '../screens/EnrolledCoursesScreen';

const RootStack = createStackNavigator();

const AppNavigator = () => {
  const { isLoggedIn } = useContext(StudentContext);

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {!isLoggedIn ? (
          <RootStack.Screen name="Auth" component={AuthScreen} />
        ) : (
          <>
            {/* MainTabNavigator is nested inside this Stack */}
            <RootStack.Screen name="Main" component={MainTabNavigator} />
            {/* These screens sit on top of the tab navigator (stack navigation) */}
            <RootStack.Screen name="EditProfile"      component={EditProfileScreen} />
            <RootStack.Screen name="EnrolledCourses"  component={EnrolledCoursesScreen} />
          </>
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
