import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import InspectionCreateScreen from '../screens/InspectionCreateScreen';
import MaintenanceCreateScreen from '../screens/MaintenanceCreateScreen';
import DrawerNavigator from './DrawerNavigator';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { token, loading } = useContext(AuthContext);

  if (loading) return null; // Show nothing while loading token

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!token ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            {/* Drawer for main modules */}
            <Stack.Screen name="Main" component={DrawerNavigator} />

            {/* Screens pushed on top of drawer */}
            <Stack.Screen name="CreateInspection" component={InspectionCreateScreen} />
            <Stack.Screen name="CreateMaintenance" component={MaintenanceCreateScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
