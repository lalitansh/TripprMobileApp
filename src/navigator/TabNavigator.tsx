import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, StyleSheet } from 'react-native';

import StayHomeScreen from '../screens/Homestay/StayHomeScreen';
import Home from '../screens/Tripper/Home';
import ProfileDetails from '../screens/Auth/ProfileDetails';
import Booking from '../screens/Booking';
import { Icons } from '../assets/icons';

// Define the parameter list for the tab navigator
export type RootTabParamList = {
  Home: undefined;
  Profile: undefined;
  CarsHire: undefined;
  HolidayHomes: undefined;
  Booking: undefined;
  Search: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const getTabBarIcon = (routeName: keyof RootTabParamList, color: string) => {
  let icon;

  switch (routeName) {
    case 'CarsHire':
      icon = Icons.SteeringWheel;
      break;
    case 'HolidayHomes':
      icon = Icons.Home;
      break;
    case 'Booking':
      icon = Icons.Booking;
      break;
    case 'Profile':
      icon = Icons.Profile;
      break;
    default:
      icon = Icons.Home; // fallback icon
  }

  return <Image source={icon} style={[styles.icon, { tintColor: color }]} />;
};

const screenOptions = ({ route }: any) => ({
  headerShown: false,
  tabBarStyle: { backgroundColor: '#ffffff' },
  tabBarIcon: ({ color }: { color: string }) => getTabBarIcon(route.name, color),
  tabBarActiveTintColor: '#0056FB',
  tabBarInactiveTintColor: '#888888',
});

const TabNavigator = () => {
  return (
    <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen name="CarsHire" component={Home} options={{ tabBarLabel: 'Car Hire' }} />
      <Tab.Screen name="HolidayHomes" component={StayHomeScreen} options={{ tabBarLabel: 'Holiday Homes' }} />
      <Tab.Screen name="Booking" component={Booking} />
      <Tab.Screen name="Profile" component={ProfileDetails} />
    </Tab.Navigator>
  );
};

export default TabNavigator;

const styles = StyleSheet.create({
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
