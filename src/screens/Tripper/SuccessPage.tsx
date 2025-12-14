import React, { useEffect, useRef } from 'react';
import { Text, StyleSheet, TouchableOpacity, Animated, Image} from 'react-native';
import {Fonts} from '../../assets/fonts';
import {Routes} from '../../navigator/routes';
import LinearGradient from 'react-native-linear-gradient';
import { Icons } from '../../assets/icons';
import { Colors } from '../../utils/colors';
import { CommonActions } from '@react-navigation/native';

const SuccessPage = ({route, navigation}) => {
  const {paymentId = 1234} = route.params || {};

  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 5,
    }).start();
  }, []);

  return (
    <LinearGradient colors={['#D0EFFF', '#FFFFFF']} style={styles.container}>
      <Animated.View style={[styles.content, {transform: [{scale: scaleAnim}]}]}>
        <Image
          source={Icons.successCheck} // Replace with your check icon
          style={styles.icon}
        />
        <Text style={styles.title}>Payment Successful!</Text>
        <Text style={styles.message}>Your booking has been confirmed.</Text>
        <Text style={styles.paymentId}>Payment ID: #{paymentId}</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: Routes.Tabs }],
              })
            );
          }}>
          <Text style={styles.buttonText}>Go to Home</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    backgroundColor: '#FFFFFF',
    padding: 32,
    borderRadius: 20,
    alignItems: 'center',
    width: '85%',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 6,
  },
  icon: {
    width: 64,
    height: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
    color: Colors.Black,
    fontFamily: Fonts.ManropeBold,
  },
  message: {
    fontSize: 16,
    marginBottom: 16,
    textAlign: 'center',
    color: '#374151',
    fontFamily: Fonts.ManropeRegular,
  },
  paymentId: {
    fontSize: 14,
    marginBottom: 24,
    color: '#6B7280',
    fontFamily: Fonts.ManropeRegular,
  },
  button: {
    backgroundColor: '#0056FB',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Fonts.ManropeSemiBold,
  },
});

export default SuccessPage;
