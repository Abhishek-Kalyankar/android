import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import DashboardScreen from '../screens/DashboardScreen';
import InspectionListScreen from '../screens/InspectionListScreen';
import MaintenanceListScreen from '../screens/MaintenanceListScreen';
import LiveCameraScreen from '../screens/LiveCameraScreen';
import theme from '../theme';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
        drawerStyle: {
          backgroundColor: theme.colors.background,
          width: 240,
        },
        drawerLabelStyle: {
          color: theme.colors.textPrimary,
          fontWeight: '600',
        },
        sceneContainerStyle: {
          backgroundColor: theme.colors.background,
        },
      }}
    >
      <Drawer.Screen name="Dashboard" component={DashboardScreen} />
      <Drawer.Screen name="Inspections" component={InspectionListScreen} />
      <Drawer.Screen name="Maintenance" component={MaintenanceListScreen} />
      <Drawer.Screen name="Camera" component={LiveCameraScreen} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
