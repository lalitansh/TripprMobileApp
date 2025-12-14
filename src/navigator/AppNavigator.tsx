import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import StackNavigator from './StackNavigator';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { store, persistor } from '../../src/Redux/store';
import { PersistGate } from 'redux-persist/integration/react';
import Toast from 'react-native-toast-message';
import NetworkStatus from '../components/NetworkState';

const AppNavigator = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <StatusBar translucent={true} backgroundColor="#ffffff" barStyle="dark-content" />
          <NavigationContainer>
            <StackNavigator />
          </NavigationContainer>
          <Toast />
          <NetworkStatus />
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

export default AppNavigator;
