import React, {useEffect} from 'react';
import {Image, StyleSheet, StatusBar, View} from 'react-native';
import LottieView from 'lottie-react-native';
import LinearGradient from 'react-native-linear-gradient';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../navigator/StackNavigator';
import AsyncStorage from '@react-native-async-storage/async-storage';

type SplashScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Splash'
>;

const SplashScreen = ({
  navigation,
}: {
  navigation: SplashScreenNavigationProp;
}) => {
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     navigation.replace('Tabs');
  //   }, 2000);
  //   return () => clearTimeout(timer);
  // }, [navigation]);
  // useEffect(() => {
  //   const checkToken = async () => {
  //     try {
  //       const token = await AsyncStorage.getItem('ACCESS_TOKEN');
  //       setTimeout(() => {
  //         if (token) {
  //           navigation.replace('Tabs');
  //         } else {
  //           navigation.replace('Tabs');
  //         }
  //       }, 2000);
  //     } catch (e) {
  //       console.error('Error reading token from AsyncStorage', e);
  //       navigation.replace('MobileSignup');
  //     }
  //   };
  //   checkToken();
  // }, [navigation]);

  return (
    <LinearGradient
      colors={['#34D399', '#059669']}
      style={styles.container}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1}}>
      <StatusBar
        backgroundColor="transparent"
        barStyle="light-content"
        translucent
      />
      <View style={styles.content}>
        <Image
          source={require('../../assets/images/splash_image.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <View style={styles.loaderContainer}>
        <LottieView
          source={require('../../assets/animations/splash_loader.json')}
          autoPlay
          loop
          style={styles.loader}
        />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  content: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  logo: {width: 200, height: 200},
  loaderContainer: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  loader: {width: 100, height: 100},
});

export default SplashScreen;
