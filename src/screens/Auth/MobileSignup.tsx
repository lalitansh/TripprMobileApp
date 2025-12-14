import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Yup from 'yup';
import CountryPicker from 'react-native-country-picker-modal';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Images } from '../../assets/images';
// import { Colors } from 'react-native/Libraries/NewAppScreen';
import axiosCall from '../../network/api';
import {useNavigation} from '@react-navigation/native';
import { Routes } from '../../navigator/routes';
import { activeBaseURL } from '../../constants/apiConstant';


const RESEND_OTP_TIME = 30;

const phoneSchema = Yup.string()
  .required('Phone number is required')
  .matches(/^[6-9]\d{9}$/, {message:'Enter a valid 10-digit mobile number', excludeEmptyString: true});

const otpSchema = Yup.string()
  .required('Please enter the OTP')
  .matches(/^\d{6}$/, {
    message: 'OTP must be exactly 6 digits',
    excludeEmptyString: true,
  });

export default function LoginWithOtp() {
  // const [countryCode, setCountryCode] = useState<'IN' | string>('IN');
  const [callingCode, setCallingCode] = useState('91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);
  const [stage, setStage] = useState<'initial' | 'sending' | 'sent'>('initial');
  const [loading, setLoading] = useState(false);
  // Resend OTP logic
  const [timer, setTimer] = useState(RESEND_OTP_TIME);
  const [resendEnabled, setResendEnabled] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const navigation = useNavigation();

  useEffect(() => {
    if (stage === 'sent' && timer > 0) {
      timerRef.current = setTimeout(() => setTimer(timer - 1), 1000);
    } else if (timer === 0) {
      setResendEnabled(true);
    }
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [stage, timer]);

  const handleSendOtp = async () => {
    try {
      await phoneSchema.validate(phoneNumber);
      setPhoneError(null);
    } catch (validationError: any) {
      setPhoneError(validationError.message);
      return;
    }

    setStage('sending');
    setLoading(true);
    try {
      const {data} = await axiosCall.post(
        `${activeBaseURL}vehicles/leads/get_otp`,
        {
          mobile: `+${callingCode}${phoneNumber}`,
        },
      );
      if (data?.otp) {
        console.log('OTP:', data.otp); // Dev only
      }
      setStage('sent');
      setTimer(RESEND_OTP_TIME);
      setResendEnabled(false);
    } catch (error: any) {
      setPhoneError(error?.response?.data?.message || 'Failed to send OTP');
      setStage('initial');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    try {
      await otpSchema.validate(otp);
      setOtpError(null);
    } catch (validationError: any) {
      setOtpError(validationError.message);
      return;
    }
    if (!phoneNumber || !otp) return;
    setLoading(true);

    try {
      const {data} = await axiosCall.post(
        `${activeBaseURL}vehicles/leads/verify-otp`,
        {
          mobile: `+${callingCode}${phoneNumber}`,
          otp,
        },
      );

      if (data?.auth_key) {
        await AsyncStorage.setItem('ACCESS_TOKEN', data.auth_key);
        await AsyncStorage.setItem('USER', JSON.stringify(data.user));
        navigation.reset({index: 0, routes: [{name: Routes.Tabs} as any]});
      } else {
        setOtpError('Invalid OTP, please try again');
      }
    } catch (error: any) {
      setOtpError(error?.response?.data?.message || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
    console.log('Verifying OTP:', otp);
  };

  const handleResendOtp = () => {
    if (resendEnabled) {
      setTimer(RESEND_OTP_TIME);
      setResendEnabled(false);
      handleSendOtp();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={{flexGrow: 1, justifyContent: 'flex-start'}}
          keyboardShouldPersistTaps="handled">
          {/* Top Image */}
          <Image
            source={Images.signUpHeroImage}
            style={styles.doodle}
            resizeMode="contain"
          />

          {/* Subtitle */}
          <Text style={styles.title}>Login with mobile number</Text>
          <Text style={styles.subtitle}>
            {stage === 'sent'
              ? 'Enter the OTP sent to your mobile number'
              : 'Please enter your mobile number'}
          </Text>

          {/* Phone input */}
          <View style={styles.phoneRow}>
            <CountryPicker countryCode="IN" withFlag withCallingCode />
            <Text
              style={[styles.callingCode, stage === 'sent' && {color: '#aaa'}]}>
              +{callingCode}
            </Text>
            <TextInput
              style={[styles.phoneInput, stage === 'sent' && {color: '#aaa'}]}
              placeholder="9898989898"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={text => {
                setPhoneNumber(text.replace(/[^0-9]/g, ''));
                // setPhoneError(null);
              }}
              maxLength={10}
              autoFocus
              editable={stage !== 'sent'}
            />
          </View>
          {phoneError && <Text style={styles.errorText}>{phoneError}</Text>}
          {/* OTP input - only after sent */}
          {stage === 'sent' && (
            <>
              <TextInput
                style={styles.otpInput}
                placeholder="Enter OTP"
                keyboardType="number-pad"
                maxLength={6}
                value={otp}
                autoFocus
                onChangeText={enteredOtp => {
                  setOtp(enteredOtp.replace(/[^0-9]/g, ''));
                  // setOtpError(null);
                }}
              />
              {otpError && <Text style={styles.errorText}>{otpError}</Text>}
              <TouchableOpacity
                onPress={handleResendOtp}
                disabled={!resendEnabled}>
                <Text
                  style={[
                    styles.resend,
                    {color: resendEnabled ? '#007bff' : '#aaa'},
                  ]}>
                  Resend OTP{' '}
                  {resendEnabled
                    ? ''
                    : `in 00:${String(timer).padStart(2, '0')}`}
                </Text>
              </TouchableOpacity>
            </>
          )}

          {/* Primary Button */}
          <TouchableOpacity
            style={[styles.button, loading && {opacity: 0.7}]}
            onPress={stage === 'sent' ? handleVerify : handleSendOtp}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>
                {stage === 'sent' ? 'Verify OTP' : 'Get OTP'}
              </Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  doodle: {
    width: '80%',
    height: 200,
    alignSelf: 'center',
    marginBottom: 20,
  },
  logoContainer: {
    gap: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  // logoImage: {
  //   height: 100,
  //   width: 300,
  //   marginBottom: 20,
  // },
  resend: {
    textAlign: 'right',
    marginBottom: 16,
    fontSize: 14,
    color: '#aaa',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  callingCode: {
    fontSize: 16,
  },
  phoneInput: {
    fontSize: 16,
    flex: 1,
    height: 50,
  },
  errorText: {
    color: 'red',
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  otpInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    height: 50,
    fontSize: 16,
    textAlign: 'center',
    letterSpacing: 5,
  },
  button: {
    width: '100%',
    backgroundColor: '#0056FB',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  secondary: {
    color: '#8A2BE2',
    fontWeight: '500',
    marginTop: 10,
  },
});
