import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {
  CustomInput,
  CustomPlainInput,
  CustomActionSheetPicker,
  CustomDatePicker,
  ErrorMessage,
} from '../../components/CustomForm';
import CustomButton from '../../components/CustomButton';
import CustomHeader from '../../components/CustomHeader';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList} from '../../navigator/StackNavigator';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {launchImageLibrary} from 'react-native-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ProfileDetailsNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ProfileDetails'
>;
type ProfileDetailsRouteProp = RouteProp<RootStackParamList, 'ProfileDetails'>;
type UserData = {
  name: string;
  email: string;
  contact: string;
  role: string;
};

const ProfileSchema = Yup.object().shape({
  fullName: Yup.string().required('full name is required'),
  dateOfBirth: Yup.string().required('date of birth is required'),
  email: Yup.string().email('invalid email').required('email is required'),
  phoneNumber: Yup.string()
    .matches(/^\d{10}$/, 'phone number must be 10 digits')
    .required('phone number is required'),
  gender: Yup.string().required('gender is required'),
});

const ProfileDetails = ({
  navigation,
}: {
  navigation: ProfileDetailsNavigationProp;
  route: ProfileDetailsRouteProp;
}) => {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [initialValues, setInitialValues] = useState({
    fullName: '',
    dateOfBirth: '',
    email: '',
    phoneNumber: '',
    gender: '',
  });

  useEffect(() => {
    const getUserData = async () => {
      try {
        const userString = await AsyncStorage.getItem('USER');
        if (userString) {
          const user = JSON.parse(userString);
          setUserData(user);
          // Set initial values for the form
          setInitialValues({
            fullName: user.name || '',
            dateOfBirth: user.dob || '',
            email: user.email || '',
            phoneNumber: user.contact || '',
            gender: user.gender || '',
          });
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    getUserData();
  }, []);

  const pickImage = () => {
    launchImageLibrary({mediaType: 'photo', quality: 1}, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        setProfileImage(response.assets[0].uri || null);
      }
    });
  };
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <CustomHeader title="Fill Your Profile" navigation={navigation} />

        <View style={styles.avatarContainer}>
          <TouchableOpacity style={styles.avatarWrapper} onPress={pickImage}>
            {profileImage ? (
              <Image source={{uri: profileImage}} style={styles.avatar} />
            ) : (
              <Image
                source={require('../../../assets/images/person.png')}
                style={styles.imageAvatar}
                resizeMode="contain"
              />
            )}
            <View style={styles.pencilIcon}>
              <Ionicons name="pencil" size={20} color="#fff" />
            </View>
          </TouchableOpacity>
        </View>
        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={ProfileSchema}
          onSubmit={values => {
            console.log({values, profileImage});
            navigation.navigate('Tabs');
          }}>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
            setFieldValue,
          }) => (
            <>
              <CustomPlainInput
                placeholder="Full Name"
                value={values.fullName}
                onChangeText={handleChange('fullName')}
                onBlur={handleBlur('fullName')}
              />
              <ErrorMessage
                touched={touched.fullName}
                error={errors.fullName}
              />

              <CustomDatePicker
                value={values.dateOfBirth}
                onChange={date => setFieldValue('dateOfBirth', date)}
                placeholder="Date of Birth"
              />
              <ErrorMessage
                touched={touched.dateOfBirth}
                error={errors.dateOfBirth}
              />

              <CustomInput
                type="email"
                placeholder="Email"
                value={values.email}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
              />
              <ErrorMessage touched={touched.email} error={errors.email} />

              <CustomPlainInput
                iconName="call"
                placeholder="Phone Number"
                value={values.phoneNumber}
                onChangeText={handleChange('phoneNumber')}
                onBlur={handleBlur('phoneNumber')}
                keyboardType="phone-pad"
              />
              <ErrorMessage
                touched={touched.phoneNumber}
                error={errors.phoneNumber}
              />

              <CustomActionSheetPicker
                options={['Male', 'Female', 'Other']}
                selectedValue={values.gender}
                onValueChange={value => setFieldValue('gender', value)}
                placeholder="Gender"
              />
              <ErrorMessage touched={touched.gender} error={errors.gender} />
              <View style={styles.spacer} />

              <CustomButton
                title="Continue"
                isActive={
                  !!values.fullName ||
                  !!values.dateOfBirth ||
                  !!values.email ||
                  !!values.phoneNumber ||
                  !!values.gender
                }
                onPress={handleSubmit as any}
              />
            </>
          )}
        </Formik>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 48,
    flexGrow: 1,
  },
  spacer: {flex: 1},
  avatarContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FAFAFA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageAvatar: {
    width: 140,
    height: 140,
  },
  pencilIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#1AB65C',
    borderRadius: 12,
    width: 29,
    height: 29,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ProfileDetails;
