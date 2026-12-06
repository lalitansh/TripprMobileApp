import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import SignupScreen from '../screens/Auth/SignupScreen';
import ForgotPassword from '../screens/Auth/ForgotPassword';
import ProfileDetails from '../screens/Auth/ProfileDetails';
import Home from '../screens/Tripper/Home';
import Cars from '../screens/Tripper/Cars';
import CarDetails from '../screens/Tripper/CarDetails';
import SuccessPage from '../screens/Tripper/SuccessPage';
import HomeStays from '../screens/Tripper/HomeStays';
import HotelDetails from '../screens/Tripper/HotelDetails';
import StayHomeScreen from '../screens/Homestay/StayHomeScreen';
import StayHotelDetailScreen from '../screens/Homestay/StayHotelDetailScreen';
import StayHotelBookingScreen from '../screens/Homestay/StayHotelCalendarBooking';
import StaySearchScreen from '../screens/Homestay/StaySearchScreen';
import MobileSignup from '../screens/Auth/MobileSignup';

export type RootStackParamList = {
  Splash: undefined;
  Home: undefined
  // Login: undefined;
  // Signup: undefined;
  // MobileSignup: undefined;
  ForgotPassword: undefined;
  ProfileDetails: undefined; // Optional params
  Tabs: undefined;
  Cars: undefined;
  CarDetails: undefined;
  SuccessPage: undefined;
  HomeStays: undefined;
  HotelDetails: undefined;
  StayHomeScreen: undefined;
  StayHotelDetailScreen: undefined;
  StayHotelBookingScreen: undefined;
  StaySearchScreen: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const StackNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Home" component={Home} />
      {/* <Stack.Screen name="Login" component={LoginScreen} /> */}
      {/* <Stack.Screen name="Signup" component={SignupScreen} /> */}
      {/* <Stack.Screen name="MobileSignup" component={MobileSignup} /> */}
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="ProfileDetails" component={ProfileDetails} />
      <Stack.Screen name="Tabs" component={TabNavigator} />
      <Stack.Screen name="Cars" component={Cars} />
      <Stack.Screen name="CarDetails" component={CarDetails} />
      <Stack.Screen name="SuccessPage" component={SuccessPage} />
      <Stack.Screen name="HomeStays" component={HomeStays} />
      <Stack.Screen name="HotelDetails" component={HotelDetails} />
      <Stack.Screen name="StayHomeScreen" component={StayHomeScreen} />
      <Stack.Screen
        name="StayHotelDetailScreen"
        component={StayHotelDetailScreen}
      />
      <Stack.Screen
        name="StayHotelBookingScreen"
        component={StayHotelBookingScreen}
      />
      <Stack.Screen name="StaySearchScreen" component={StaySearchScreen} />
    </Stack.Navigator>
  );
};

export default StackNavigator;
