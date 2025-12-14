import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
  Image,
  ScrollView,
} from 'react-native';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {CustomInput, ErrorMessage} from '../../components/CustomForm';
import CustomButton from '../../components/CustomButton';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigator/StackNavigator';

type SignupScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Signup'
>;

const SignupSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

const SignupScreen = ({
  navigation,
}: {
  navigation: SignupScreenNavigationProp;
}) => {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.emptyHeader} />

        <Text style={styles.title}>Create your Account</Text>

        <Formik
          initialValues={{email: '', password: ''}}
          validationSchema={SignupSchema}
          onSubmit={values =>
            navigation.navigate('ProfileDetails', {
              email: values.email,
              password: values.password,
            })
          }>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
          }) => (
            <>
              <CustomInput
                type="email"
                placeholder="Email"
                value={values.email}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
              />
              <ErrorMessage touched={touched.email} error={errors.email} />

              <CustomInput
                type="password"
                placeholder="Password"
                value={values.password}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
              />
              <ErrorMessage
                touched={touched.password}
                error={errors.password}
              />

              <CustomButton
                title="Sign up"
                isActive={!!values.email || !!values.password}
                onPress={handleSubmit as any}
              />
            </>
          )}
        </Formik>

        <View style={styles.dividerContainer}>
          <View style={styles.dividerLine} />
          <Text style={styles.socialTitle}>or continue with</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialContainer}>
          <View style={styles.socialIcon}>
            <Image
              source={require('../../../assets/images/facebook.png')}
              style={styles.socialLogo}
              resizeMode="contain"
            />
          </View>
          <View style={styles.socialIcon}>
            <Image
              source={require('../../../assets/images/google.png')}
              style={styles.socialLogo}
              resizeMode="contain"
            />
          </View>
          <View style={styles.socialIcon}>
            <Image
              source={require('../../../assets/images/apple.png')}
              style={styles.socialLogo}
              resizeMode="contain"
            />
          </View>
        </View>

        <View style={styles.spacer} />
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <View style={styles.linkContainer}>
            <Text style={styles.linkText}>Already have an account?</Text>
            <Text style={styles.signInText}>Sign In</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  emptyHeader: {
    height: 48,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 48,
    flexGrow: 1,
  },
  title: {
    fontSize: 48,
    marginBottom: 40,
    color: '#212121',
    fontFamily: 'Urbanist-Bold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    marginTop: 70,
  },
  dividerLine: {flex: 1, height: 1, backgroundColor: '#EEEEEE'},
  socialTitle: {
    color: '#616161',
    fontSize: 18,
    fontFamily: 'Urbanist-SemiBold',
    marginHorizontal: 10,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    columnGap: 20,
  },
  socialIcon: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 16,
    paddingHorizontal: 32,
    paddingVertical: 18,
  },
  socialLogo: {height: 24, width: 24},
  spacer: {flex: 1},
  linkContainer: {flexDirection: 'row', alignSelf: 'center', columnGap: 8},
  linkText: {color: '#9E9E9E', fontSize: 14, fontFamily: 'Urbanist-Regular'},
  signInText: {color: '#1AB65C', fontSize: 14, fontFamily: 'Urbanist-SemiBold'},
});

export default SignupScreen;
