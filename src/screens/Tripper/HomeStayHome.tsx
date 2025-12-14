import DateTimePicker from '@react-native-community/datetimepicker';
import axios from 'axios';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Animated,
  FlatList,
  Image,
  ImageBackground,
  Linking,
  Modal,
  Pressable,
  requireNativeComponent,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Toast from 'react-native-toast-message';
import {Fonts} from '../../assets/fonts';
import {Images} from '../../assets/images';
import {Routes} from '../../navigation/routes';
import {Colors} from '../../utils/colors';
import {WebView} from 'react-native-webview';
import Icon from 'react-native-vector-icons/FontAwesome';
import FastImage from 'react-native-fast-image';
import {PermissionsAndroid} from 'react-native';
import {ToastAndroid} from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { activeBaseURL, googleMapApiKey, olaApi, url } from '../../constants/apiConstant';
import axiosCall from '../../network/api';
const HomeStayHome = ({navigation}) => {
  const [location, setLocation] = useState({
    latitude: 0,
    longitude: 0,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  const [drawerVisible, setDrawerVisible] = useState(false);
  const drawerAnimation = useRef(new Animated.Value(-300)).current; // Start offscreen

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const imageTextPairs = [
    {image: Images.c1, text: 'Escape the City, Escape the Stress'},
    {image: Images.c2, text: 'Weekend Getaway? We\'ve Got the Ride!'},
    {image: Images.c3, text: 'Nandi Hills, Coorg, Mysore... Where to Next?'},
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      fadeOutIn();
      setIndex(prevIndex => (prevIndex + 1) % imageTextPairs.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const fadeOutIn = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const options = [
    {label: 'Outstation One Way', icon: Images.CAR},
    {label: 'Outstation Round trip', icon: Images.CAR},
    {label: 'Local', icon: Images.CAR},
    {label: 'Airport Cabs', icon: Images.CAR},
  ];

  const [selectedOption, setSelectedOption] = useState(options[0].label);
  const [travelDirection, setTravelDirection] = useState(true);

  const [selectedTab, setSelectedTab] = useState('HomeStays');

  const handleTabPress = tab => {
    console.log('clicked on tab', tab);
    setSelectedTab(tab);
  };

  const requestLocationPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Access Required',
          message: 'This App needs to Access your location',
        },
      );

      console.log('check permission status', granted);

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        getCurrentLocation();
      } else if (granted === PermissionsAndroid.RESULTS.DENIED) {
        ToastAndroid.show('Permission Denied!', ToastAndroid.LONG);
      } else if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
        // Show an alert and guide the user to the app settings
        Alert.alert(
          'Location Permission Required',
          'You have set location permissions to "Never Ask Again". Please enable them from the app settings.',
          [
            {text: 'Cancel', style: 'cancel'},
            {
              text: 'Open Settings',
              onPress: () => Linking.openSettings(),
            },
          ],
          {cancelable: false},
        );
      }
    } catch (err) {
      console.log('Error requesting location permission', err);
    }
  };

  React.useEffect(() => {
    requestLocationPermission();
  }, []);

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      position => {
        const region = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        };

        // {"latitude": 26.3822058, "latitudeDelta": 0.0922, "longitude": 80.4129317, "longitudeDelta": 0.0421}
        console.log('Current region:', region);
        fetchAddress(position.coords.latitude, position.coords.longitude);
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
      },
      error => {
        console.log('Error getting location:', error);
      },
      {
        enableHighAccuracy: false,
        timeout: 30000,
        maximumAge: 1000,
      },
    );
  };

  const [pickUpLocation, setPickUpLocation] = useState('');
  const [locationLocation, setlocationLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('');
  const [startDate, setStartDate] = useState(new Date()) as any;
  const [startDateEnd, setStartDateEnd] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showDatePickerEnd, setShowDatePickerEnd] = useState(false);

  const ShowDatePickerEnd = () => {
    setShowDatePickerEnd(!showDatePickerEnd);
  };

  const ShowDatePickerStart = () => {
    setShowDatePicker(!showDatePicker);
  };
  const [pickUpSuggestions, setPickUpSuggestions] = useState([]);
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [dropSuggestions, setDropSuggestions] = useState([]);
  const [filteredPickUpSuggestions, setFilteredPickUpSuggestions] = useState(
    [],
  );
  const [filteredLocationSuggestions, setFilteredLocationSuggestions] =
    useState([]);
  const [filteredDropSuggestions, setFilteredDropSuggestions] = useState([]);
  const [selectedPickUp, setSelectedPickUp] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedDrop, setSelectedDrop] = useState(null);

  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const [pets, setPets] = useState(0);

  const [pickUpSearch, setPickUpSearch] = useState('');
  const [locationSearch, setLocationSearch] = useState('');
  const [dropSearch, setDropSearch] = useState('');
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedTimeEnd, setSelectedTimeEnd] = useState(null);
  const [showTimeModal, setShowTimeModal] = useState(false);
  const [showTimeModalEnd, setShowTimeModalEnd] = useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false); // New state for phone modal
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const fetchSuggestionsDROP = async (query, isPickUp) => {
    try {
      const response = await axiosCall.get(
        `${olaApi.places}autocomplete?input=${query}&api_key=${googleMapApiKey}`,
      );
      console.log('getting::', response?.data);
      const suggestions = response.data?.predictions?.map(prediction => ({
        label: prediction.structured_formatting.main_text,
        value: prediction.description,
        place_id: prediction.place_id,
        location: prediction.geometry.location,
      }));

      if (isPickUp) {
        setPickUpSuggestions(suggestions);
        setFilteredPickUpSuggestions(suggestions);
      } else {
        setDropSuggestions(suggestions);
        setFilteredDropSuggestions(suggestions);
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  };

  // const fetchSuggestionsLocation = async (query) => {
  //     try {
  //         const response = await axiosCall.get(`${olaApi.places}autocomplete?input=${query}&api_key=${googleMapApiKey}`);
  //         console.log("getting ", response?.data);
  //         const suggestions = response.data?.predictions?.map(prediction => ({
  //             label: prediction.structured_formatting.main_text,
  //             value: prediction.description,
  //             place_id: prediction.place_id,
  //             location: prediction.geometry.location,
  //         }));
  //         console.log("suggestion --- - -", suggestions)
  //         setLocationSuggestions(suggestions);
  //         setFilteredLocationSuggestions(suggestions);
  //     } catch (error) {
  //         console.error('Error fetching suggestions:', error);
  //     }
  // };
  const fetchAddress = async (latitude, longitude) => {
    try {
      const response = await axiosCall.get(
        `${olaApi.places}reverse-geocode?latlng=${latitude},${longitude}&api_key=${googleMapApiKey}`,
      );

      const result = response.data;

      if (result.status === 'ok' && result.results.length > 0) {
        // Extracting the first result's formatted address
        const formattedAddress = result.results[0].formatted_address;
        console.log(
          'formasetAddress::',
          result.results[0]?.address_components[2]?.short_name,
        );
        setAddress(result.results[0]?.address_components[2]?.short_name);
      } else {
        setAddress('Address not found');
      }
    } catch (error) {
      console.error('Error fetching address:', error);
      setAddress('Error fetching address');
    }
  };

  const fetchSuggestions = async (query, isPickUp) => {
    try {
      const response = await axiosCall.get(
        `${olaApi.places}autocomplete?input=${query}&location=${location?.latitude},${location?.longitude}&radius=10000&api_key=${googleMapApiKey}`,
      );

      console.log('getting::', response?.data);
      const suggestions = response.data?.predictions?.map(prediction => ({
        label: prediction.structured_formatting.main_text,
        value: prediction.description,
        place_id: prediction.place_id,
        location: prediction.geometry.location,
      }));

      if (isPickUp) {
        setPickUpSuggestions(suggestions);
        setFilteredPickUpSuggestions(suggestions);
      } else {
        setDropSuggestions(suggestions);
        setFilteredDropSuggestions(suggestions);
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  };

  const fetchSuggestionsLocation = async query => {
    try {
      // Fetch the list of cities from the API
      const response = await axiosCall.get( activeBaseURL + url.getCities);
      const cities = response.data;

      // Filter the cities based on the query
      const filteredCities = cities.filter(city =>
        city.toLowerCase().includes(query.toLowerCase()),
      );

      // Map the filtered cities to the desired format
      const suggestions = filteredCities.map(city => ({
        label: city,
        value: city,
        place_id: null, // No place_id available in the new API response
        location: null, // No location information available in the new API response
      }));

      console.log('suggestions::', suggestions);

      // Set the suggestions to state or other handlers
      setLocationSuggestions(suggestions);
      setFilteredLocationSuggestions(suggestions);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  };
  const handlePickUpChange = text => {
    setPickUpLocation(text);
    if (text.length > 2) {
      fetchSuggestions(text, true);
    } else {
      setPickUpSuggestions([]);
      setPickUpSearch('');
      setFilteredPickUpSuggestions([]);
    }
  };

  const handleLocationChange = text => {
    setlocationLocation(text);
    if (text.length > 2) {
      fetchSuggestionsLocation(text);
    } else {
      setLocationSuggestions([]);
      setLocationSearch('');
      setFilteredLocationSuggestions([]);
    }
  };

  const handleDropChange = text => {
    setDropLocation(text);
    if (text.length > 2) {
      fetchSuggestionsDROP(text, false);
    } else {
      setDropSuggestions([]);
      setDropSearch('');
      setFilteredDropSuggestions([]);
    }
  };

  const handleSelectPickUp = item => {
    setPickUpLocation(item?.label);
    setSelectedPickUp(item?.label);
    setPickUpSuggestions([]);
    setFilteredPickUpSuggestions([]);
    setPickUpSearch('');
  };
  const handleSelectLocation = item => {
    setlocationLocation(item?.label);
    setSelectedLocation(item?.label);
    setLocationSuggestions([]);
    setFilteredLocationSuggestions([]);
    setLocationSearch('');
  };

  const handleSelectDrop = item => {
    setDropLocation(item.label);
    setSelectedDrop(item.label);
    setDropSuggestions([]);
    setFilteredDropSuggestions([]);
    setDropSearch('');
  };

  const handlePickUpSearch = text => {
    setPickUpSearch(text);
    const filtered = pickUpSuggestions.filter(item =>
      item.label.toLowerCase().includes(text.toLowerCase()),
    );
    setFilteredPickUpSuggestions(filtered);
  };
  const handleLocationSearch = text => {
    setLocationSearch(text);
    const filtered = pickUpSuggestions.filter(item =>
      item.label.toLowerCase().includes(text.toLowerCase()),
    );
    setFilteredPickUpSuggestions(filtered);
  };

  const handleDropSearch = text => {
    setDropSearch(text);
    const filtered = dropSuggestions.filter(item =>
      item.label.toLowerCase().includes(text.toLowerCase()),
    );
    setFilteredDropSuggestions(filtered);
  };

  console.log('cehaddressaddress', address);
  const navigate = () => {
    // Check if any of the required fields are missing
    if (
      !selectedPickUp ||
      !selectedDrop ||
      !startDate ||
      !selectedTime ||
      adults + children + pets <= 0
    ) {
      // You can use an alert or some other method to notify the user
      Toast.show({
        type: 'success',
        text1: 'Please fill in all fields',
        position: 'top',
      });
      return; // Exit the function early if validation fails
    }

    // Calculate the total number of passengers
    // let passenger = adults + children + pets;

    // console.log("On search click ", passenger, selectedPickUp, selectedDrop, startDate, selectedTime);

    // // Navigate to the Cars screen with the provided parameters
    // navigation.navigate(Routes.Cars, {
    //   passenger,
    //   pickUpLocation: selectedPickUp,
    //   dropLocation: selectedDrop,
    //   startDate,
    //   selectedTime,
    //   navigation,
    // });
  };

  const openDrawer = () => {
    setDrawerVisible(true);
    Animated.timing(drawerAnimation, {
      toValue: 0, // Move to the screen
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(drawerAnimation, {
      toValue: -300, // Move offscreen
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setDrawerVisible(false);
    });
  };

  const addPhone = () => {
    // Define the common validation checks
    const validationErrors = [
      {
        condition: selectedTab !== 'HomeStays' && !selectedPickUp,
        message: 'Please select a pickup location.',
      },
      {
        condition: selectedTab !== 'HomeStays' && !selectedDrop,
        message: 'Please select a drop-off location.',
      },
      {condition: !startDate, message: 'Please select a start date.'},
      {condition: !startDateEnd, message: 'Please select an end date.'},
      {
        condition: selectedTab !== 'HomeStays' && !selectedTime,
        message: 'Please select a start time.',
      },
      {
        condition: selectedTab !== 'HomeStays' && !selectedTimeEnd,
        message: 'Please select an end time.',
      },
      {
        condition: adults + children + pets <= 0,
        message: 'Please select at least one guest.',
      },
      {
        condition: selectedTab === 'HomeStays' && !locationLocation,
        message: 'Please select a location.',
      },
    ];

    // Check for validation errors
    for (const {condition, message} of validationErrors) {
      if (condition) {
        Toast.show({
          type: 'success',
          text1: `${message}`,
          position: 'top',
        });
        return; // Exit the function early if validation fails
      }
    }

    // If all fields are valid, show the phone modal
    setShowPhoneModal(true);
  };

  // Time picker related functions
  const generateTimeIntervals = () => {
    const intervals = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let min = 0; min < 60; min += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${min
          .toString()
          .padStart(2, '0')}`;
        intervals.push(time);
      }
    }
    return intervals;
  };

  const timeIntervals = generateTimeIntervals();

  const handleTimeSelect = time => {
    setSelectedTime(time);
    setShowTimeModal(false);
  };
  const handleTimeSelectEnd = time => {
    setSelectedTimeEnd(time);
    setShowTimeModalEnd(false);
  };

  const showTimePicker = () => {
    setShowTimeModal(true);
  };
  const showTimePickerEnd = () => {
    setShowTimeModalEnd(true);
  };

  const handleDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || startDate;
    ShowDatePickerStart();
    setStartDate(currentDate);
    setStartDateEnd(currentDate);
  };
  const handleDateChangeEnd = (event, selectedDate) => {
    const start = new Date(startDate);
    const end = new Date(selectedDate);
    const now = new Date(); // Current date and time

    if (end <= now) {
      Toast.show({
        type: 'error',
        text1: 'End date must be in the future.',
        position: 'top',
      });
      return;
    }

    const currentDate = selectedDate || startDateEnd;
    ShowDatePickerEnd();
    setStartDateEnd(currentDate);
  };

  const handlePhoneNumberChange = text => {
    setPhoneNumber(text);
  };

  const validatePhoneNumber = number => {
    // Simple validation for Indian phone numbers
    const phoneRegex = /^[+]?[91]?[6-9]\d{9}$/;
    return phoneRegex.test(number);
  };

  const handlePhoneModalSubmit = async () => {
    if (!validatePhoneNumber(phoneNumber)) {
      Alert.alert('Invalid phone number', 'Please enter a valid phone number.');
      return;
    }

    if (selectedTab !== 'HomeStays') {
      try {
        const payload = {
          pickup: pickUpLocation,
          drop: dropLocation,
          start_date: startDate.toISOString(),
          end_date: startDateEnd.toISOString(),
          start_time: selectedTime,
          end_time: selectedTimeEnd,
          passenger_count: adults,
          contact: phoneNumber,
        };
        const response = await axiosCall.post(
           activeBaseURL + url.showVehicles,
          payload,
        );
        navigation.navigate(Routes.Cars, {
          passenger: adults,
          pickUpLocation: selectedPickUp,
          dropLocation: selectedDrop,
          startDate,
          startDateEnd,
          selectedTime,
          navigation,
        });
      } catch (error) {
        console.error('Error calling API:', error);
        Toast.show({
          type: 'error',
          text1: 'Failed to submit the request. Please try again.',
          position: 'top',
        });
      }
    } else {
      try {
        const payload = {
          location: locationLocation,
          check_in_date: startDate.toISOString(),
          check_out_date: startDateEnd.toISOString(),
          guest_count: adults,
          contact: phoneNumber,
        };
        const response = await axiosCall.post(
           activeBaseURL + url.showProperties,
          payload,
        );
        navigation.navigate(Routes.HomeStays, {
          passenger: adults,
          pickUpLocation: locationLocation,
          dropLocation: selectedDrop,
          startDate,
          startDateEnd,
          selectedTime,
          navigation,
        });
      } catch (error) {
        console.error('Error calling API:', error);
        Toast.show({
          type: 'error',
          text1: 'Failed to submit the request. Please try again.',
          position: 'top',
        });
      }
    }
  };
  const privacy = () => {
    Linking.openURL('https://www.trippr.co.in/en/privacy-policy').catch(err =>
      console.error('An error occurred', err),
    );
  };
  const ContactUs = () => {
    Linking.openURL('https://www.trippr.co.in/en/contact-us').catch(err =>
      console.error('An error occurred', err),
    );
  };
  const Terms = () => {
    Linking.openURL('https://www.trippr.co.in/en/terms-condition').catch(err =>
      console.error('An error occurred', err),
    );
  };

  const banners = [
    {
      id: 1,
      text: 'Renting Vehicle for Outstation? Perfect. Explore from Sedan, SUV, Tempo Travellers & Bus Rentals!',
      image: Images.c1, // Replace with your actual image sources
    },
    {
      id: 2,
      text: 'Affordable Car Rentals Available Now! Book your ride today.',
      image: Images.c2,
    },
    {
      id: 3,
      text: 'Explore Our Luxury Vehicle Rentals for a Premium Experience!',
      image: Images.c3,
    },
  ];

  return (
    <>
      <ScrollView style={styles.container}>
        <ImageBackground
          source={Images.banner} // Background banner
          style={styles.backgroundImage}
          resizeMode="cover">
          <TouchableOpacity
            onPress={openDrawer}
            style={{position: 'absolute', left: 10, top: 10}}>
            <Image
              source={Images.menu}
              style={{width: 35, height: 35, tintColor: 'white'}}
            />
          </TouchableOpacity>

          <>
            <View
              style={{
                backgroundColor: '#007AFF',
                height: 30,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                alignSelf: 'flex-end',
                marginTop: 10,
                marginRight: 10,
                borderRadius: 20,
                paddingHorizontal: 10,
                shadowColor: '#000',
                shadowOffset: {width: 0, height: 2},
                shadowOpacity: 0.3,
                shadowRadius: 5,
                elevation: 5,
                borderWidth: 0.5,
                borderColor: 'white',
              }}>
              <Image
                source={Images.LOCATION}
                style={{width: 14, height: 14, tintColor: 'white'}} // Adjust icon size and color
              />
              <Text
                style={{
                  color: 'white',
                  fontSize: 14,
                  marginLeft: 5, // Add space between the icon and text
                }}>
                {address}
              </Text>
            </View>

            <View style={styles.overlay}>
              <Image
                source={imageTextPairs[index].image}
                style={styles.leftImage}
              />

              <Animated.View
                style={[
                  styles.textContainer,
                  {opacity: fadeAnim, marginTop: 35},
                ]}>
                <Text style={styles.rightText}>
                  {imageTextPairs[index].text}
                </Text>
              </Animated.View>
            </View>
          </>
        </ImageBackground>

        {/* <Text style={{ fontSize: 20, fontWeight: 'bold', fontFamily: Fonts.ManropeSemiBold, marginTop: 10 }}>
                    Trippr
                </Text> */}
        {/* <View style={{ marginBottom: 15, flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                    <Image
                        source={Images.LOCATION}
                        resizeMode='contain'
                        style={{ width: 30, height: 30,marginTop:8 }}
                    />
                    <Text numberOfLines={2} style={{ fontSize: 16, marginTop: 10,width:'90%', }}>
                        {address || 'Fetching address...'}
                    </Text>
                </View> */}

        <View style={styles.tabs1}>
          {['Cars', 'Buses', 'HomeStays'].map((tab, index) => (
            <TouchableOpacity
              key={index}
              style={styles.tab1}
              onPress={() => {
                handleTabPress(tab);
                console.log('check it is tapping or not', tab);
              }}>
              {selectedTab === tab ? (
                <LinearGradient
                  colors={['#007AFF', '#ADD4FF', '#FFFFFF']} // Gradient colors
                  style={styles.gradientBackground}>
                  <Image
                    resizeMode="contain"
                    source={
                      tab === 'Cars'
                        ? Images.c1
                        : tab === 'Buses'
                        ? Images.c2
                        : Images.c3
                    }
                    style={{width: 80, height: 80}} // Adjust icon size
                  />
                  <Text style={styles.tabText}>{tab}</Text>
                </LinearGradient>
              ) : (
                <View style={styles.gradientBackground}>
                  <Image
                    resizeMode="contain"
                    source={
                      tab === 'Cars'
                        ? Images.c1
                        : tab === 'Buses'
                        ? Images.c2
                        : Images.c3
                    }
                    style={{width: 80, height: 80}} // Adjust icon size
                  />
                  <Text style={[styles.tabText, {marginBottom: 10}]}>
                    {tab}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={{marginTop: 80}} />

        {selectedTab !== 'HomeStays' && (
          // <ScrollView
          //     horizontal
          //     showsHorizontalScrollIndicator={false}
          //     contentContainerStyle={{ flexDirection: 'row' }}
          // >
          //     {options.map((option, index) => (
          //         <TouchableOpacity
          //             key={index}
          //             style={{
          //                 marginRight: 15,
          //                 padding: 10,
          //                 borderRadius: 10,
          //                 backgroundColor: selectedOption === option.label ? '#007bff' : '#f0f0f0',
          //                 alignItems: 'center',
          //             }}
          //             onPress={() => setSelectedOption(option.label)}
          //         >
          //             <View style={{ alignItems: 'center' }}>
          //                 <Image
          //                     source={option.icon}
          //                     resizeMode='contain'
          //                     style={{ width: 60, height: 60, }}
          //                 />
          //                 <Text style={{ color: selectedOption === option.label ? '#fff' : '#000', fontSize: 10, width: 60, textAlign: 'center', fontFamily: Fonts.ManropeRegular }}>
          //                     {option.label}
          //                 </Text>
          //             </View>
          //         </TouchableOpacity>
          //     ))}
          // </ScrollView>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              flexDirection: 'row',
              paddingVertical: 10,
              paddingLeft: 20,
            }}>
            {options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={{marginRight: 15, borderRadius: 10}}
                onPress={() => setSelectedOption(option.label)}>
                {selectedOption === option.label ? (
                  <LinearGradient
                    colors={['#FFFFFF', '#ADD4FF', '#007AFF']} // Gradient colors
                    style={{
                      padding: 10,
                      borderRadius: 12,
                      alignItems: 'center',
                      borderWidth: 0.5,
                      borderColor: '#007AFF',
                    }} // Add styles for gradient
                  >
                    <View style={{alignItems: 'center'}}>
                      <Image
                        source={option.icon}
                        resizeMode="contain"
                        style={{width: 60, height: 60}}
                      />
                      <Text
                        style={{
                          color: '#fff',
                          fontSize: 10,
                          width: 60,
                          textAlign: 'center',
                          fontFamily: Fonts.ManropeRegular,
                        }}>
                        {option.label}
                      </Text>
                    </View>
                  </LinearGradient>
                ) : (
                  <View
                    style={{
                      padding: 10,
                      borderRadius: 10,
                      backgroundColor: '#f0f0f0',
                      alignItems: 'center',
                    }}>
                    <View style={{alignItems: 'center'}}>
                      <Image
                        source={option.icon}
                        resizeMode="contain"
                        style={{width: 60, height: 60}}
                      />
                      <Text
                        style={{
                          color: '#000',
                          fontSize: 10,
                          width: 60,
                          textAlign: 'center',
                          fontFamily: Fonts.ManropeRegular,
                        }}>
                        {option.label}
                      </Text>
                    </View>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {selectedTab !== 'HomeStays' && selectedOption === 'Airport Cabs' && (
          <View style={styles.toggle}>
            <Text style={{fontFamily: Fonts.ManropeRegular}}>
              Travel to Airport
            </Text>
            <Switch
              value={travelDirection}
              onValueChange={value => setTravelDirection(value)}
            />
            <Text style={{fontFamily: Fonts.ManropeRegular}}>
              Travel from Airport
            </Text>
          </View>
        )}

        {/* <Search navigation={navigation} selectedOption={selectedOption} selectedTab={selectedTab} travelDirection={travelDirection} /> */}

        {/* start of search component  */}
        <View style={{paddingHorizontal: 10, marginTop: 10}}>
          <View style={design.locationPicker}>
            {selectedTab !== 'HomeStays' && (
              <>
                <View style={design.locationItem}>
                  <Image
                    source={Images.LOCATION}
                    resizeMode="contain"
                    style={design.locationIcon}
                  />
                  <TextInput
                    style={design.locationInput}
                    placeholder="Pick Up Location"
                    value={pickUpLocation}
                    onChangeText={handlePickUpChange}
                    onFocus={() => handlePickUpSearch(pickUpSearch)} // Add onFocus to trigger search
                  />
                </View>
                {pickUpSuggestions?.length > 0 && (
                  <ScrollView style={[design.suggestionList, {height: 200}]}>
                    {filteredPickUpSuggestions.map(item => (
                      <TouchableOpacity
                        key={item?.place_id}
                        onPress={() => handleSelectPickUp(item)}
                        style={design.suggestionItem}>
                        <Text style={design.suggestionText}>{item?.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                )}
              </>
            )}

            {selectedTab === 'HomeStays' && (
              <View style={design.locationItem}>
                <TextInput
                  style={design.locationInput}
                  placeholder="Location"
                  value={locationLocation}
                  onChangeText={handleLocationChange}
                  onFocus={() => handleLocationSearch(pickUpSearch)}
                />
              </View>
            )}

            {locationSuggestions?.length > 0 && (
              <FlatList
                data={filteredLocationSuggestions}
                keyExtractor={item => item?.id}
                renderItem={({item}) => (
                  <View>
                    <TouchableOpacity
                      onPress={() => handleSelectLocation(item)}
                      style={design.suggestionItem}>
                      <Text style={design.suggestionText}>{item?.label}</Text>
                    </TouchableOpacity>
                  </View>
                )}
                style={design.suggestionList}
              />
            )}

            {selectedTab !== 'HomeStays' && (
              <View style={design.locationItem}>
                <Image
                  source={Images.LOCATION}
                  resizeMode="contain"
                  style={design.locationIcon}
                />
                <TextInput
                  style={design.locationInput}
                  placeholder="Drop Location"
                  value={dropLocation}
                  onChangeText={handleDropChange}
                  onFocus={() => handleDropSearch(dropSearch)} // Add onFocus to trigger search
                />
              </View>
            )}

            {dropSuggestions?.length > 0 && (
              <FlatList
                data={filteredDropSuggestions}
                keyExtractor={item => item.place_id}
                renderItem={({item}) => (
                  <TouchableOpacity
                    onPress={() => handleSelectDrop(item)}
                    style={design.suggestionItem}>
                    <Text style={design.suggestionText}>{item.label}</Text>
                  </TouchableOpacity>
                )}
                style={design.suggestionList}
              />
            )}
          </View>

          <View style={design.inputGroup}>
            <View style={design.inputGroup}>
              <TouchableOpacity
                style={design.datePicker}
                onPress={() => ShowDatePickerStart()}>
                <Text style={design.dateText}>{startDate?.toDateString()}</Text>
              </TouchableOpacity>

              {selectedTab !== 'HomeStays' && (
                <TouchableOpacity
                  style={design.timePicker}
                  onPress={showTimePicker}>
                  <Text style={design.dateText}>
                    {selectedTime || 'Start Time'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          <View style={design.inputGroup}>
            <View style={design.inputGroup}>
              <TouchableOpacity
                style={design.datePicker}
                onPress={() => ShowDatePickerEnd()}>
                <Text style={design.dateText}>
                  {startDateEnd.toDateString()}
                </Text>
              </TouchableOpacity>
              {selectedTab !== 'HomeStays' && (
                <TouchableOpacity
                  style={design.timePicker}
                  onPress={showTimePickerEnd}>
                  <Text style={design.dateText}>
                    {selectedTimeEnd || 'End Time'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={startDate}
              mode="date"
              display="default"
              onChange={handleDateChange}
            />
          )}
          {showDatePickerEnd && (
            <DateTimePicker
              value={startDateEnd}
              mode="date"
              display="default"
              onChange={handleDateChangeEnd}
            />
          )}

          <View style={design.locationItem}>
            {/* @ts-ignore */}
            <TextInput
              style={design.locationInput}
              placeholder="Number of Guest"
              value={adults}
              onChangeText={setAdults}
              keyboardType="numeric"
              // onFocus={() => handlePickUpSearch(pickUpSearch)} // Add onFocus to trigger search
            />
          </View>

          <TouchableOpacity
            style={[design.searchButton, {marginBottom: 10}]}
            onPress={addPhone}>
            <Text style={design.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={[styles.scrollableBanner, {marginLeft: 10}]}>
          {banners.map(banner => (
            <View
              key={banner.id}
              style={{
                flexDirection: 'row',
                width: 300,
                backgroundColor: '#ABD3FF',
                borderRadius: 12,
                marginLeft: 5,
                justifyContent: 'space-between',
                height: 90,
                alignItems: 'center', // Align items vertically centered
              }}>
              <View style={{padding: 10, flex: 1, marginTop: -10}}>
                <Text
                  style={[
                    styles.bannerText,
                    {
                      fontSize: 12,
                      color: 'black',
                      textAlign: 'left',
                    },
                  ]}>
                  {banner.text}
                </Text>
              </View>
              <View style={{justifyContent: 'center', paddingRight: 10}}>
                <Image
                  source={banner.image} // Use the image from the banner data
                  style={{
                    width: 90, // Set a width for the image
                    height: 100, // Set a height for the image
                    borderRadius: 8,
                  }}
                  resizeMode="contain" // Ensure the image fits within the dimensions
                />
              </View>
            </View>
          ))}
        </ScrollView>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.scrollableBanner}>
          {/* First Video */}
          <View style={styles.bannerItem1}>
            <FastImage
              style={styles.bannerImage1}
              source={Images.bannerVideo} // Ensure this is the correct path to your GIF
              resizeMode={FastImage.resizeMode.cover}
            />
            <View style={styles.overlay1}>
              <Text style={styles.bannerText1}>
                Outstation journeys, shared adventures.
              </Text>
            </View>
          </View>
          <View style={styles.bannerItem1}>
            <FastImage
              style={styles.bannerImage1}
              source={Images.reliable} // Ensure this is the correct path to your GIF
              resizeMode={FastImage.resizeMode.cover}
            />
            <View style={styles.overlay1}>
              <Text style={styles.bannerText1}>
                Reliable airport cabs for travelers.
              </Text>
            </View>
          </View>

          <View style={styles.bannerItem1}>
            <FastImage
              style={styles.bannerImage1}
              source={Images.bannerVideo2} // Ensure this is the correct path to your GIF
              resizeMode={FastImage.resizeMode.cover}
            />
            <View style={styles.overlay1}>
              <Text style={styles.bannerText1}>
                Pilgrimage with family and friends.
              </Text>
            </View>
          </View>
          <View style={styles.bannerItem1}>
            <FastImage
              style={styles.bannerImage1}
              source={Images.corporate} // Ensure this is the correct path to your GIF
              resizeMode={FastImage.resizeMode.cover}
            />
            <View style={styles.overlay1}>
              <Text style={styles.bannerText1}>
                Corporate outings made easy: rent with Trippr.
              </Text>
            </View>
          </View>
          <View style={styles.bannerItem1}>
            <FastImage
              style={styles.bannerImage1}
              source={Images.bannerVideo3} // Ensure this is the correct path to your GIF
              resizeMode={FastImage.resizeMode.cover}
            />
            <View style={styles.overlay1}>
              <Text style={styles.bannerText1}>Group travel made easy.</Text>
            </View>
          </View>
        </ScrollView>

        <View
          style={{
            paddingHorizontal: 20,
            alignItems: 'center',
            justifyContent: 'center',
            height: 70,
            marginBottom: 30,
          }}>
          <Image
            resizeMode="contain"
            source={Images.bottombanner}
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 8,
            }}
          />
        </View>

        <Modal transparent={true} visible={showTimeModal} animationType="slide">
          <View style={design.modalContainer}>
            <View style={design.modalContent}>
              <FlatList
                data={timeIntervals}
                keyExtractor={item => item}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={design.timeItem}
                    onPress={() => handleTimeSelect(item)}>
                    <Text style={design.timeText}>{item}</Text>
                  </TouchableOpacity>
                )}
              />
              <TouchableOpacity
                style={design.closeButton}
                onPress={() => setShowTimeModal(false)}>
                <Text style={design.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        <Modal
          transparent={true}
          visible={showTimeModalEnd}
          animationType="slide">
          <View style={design.modalContainer}>
            <View style={design.modalContent}>
              <FlatList
                data={timeIntervals}
                keyExtractor={item => item}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={design.timeItem}
                    onPress={() => handleTimeSelectEnd(item)}>
                    <Text style={design.timeText}>{item}</Text>
                  </TouchableOpacity>
                )}
              />
              <TouchableOpacity
                style={design.closeButton}
                onPress={() => setShowTimeModalEnd(false)}>
                <Text style={design.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        <Modal
          transparent={true}
          visible={showPhoneModal}
          onRequestClose={() => setShowPhoneModal(false)}>
          <View style={design.modalContainer1}>
            <View style={design.modalContent1}>
              <Text style={design.modalTitle}>
                Kindly provide your phone number to access the{' '}
                {selectedTab !== 'HomeStays' ? 'car' : 'Home Stays'} details.
              </Text>
              <TextInput
                style={design.modalInput}
                placeholder="Phone Number"
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={handlePhoneNumberChange}
              />
              <TouchableOpacity
                style={design.modalButton}
                onPress={handlePhoneModalSubmit}>
                <Text style={design.modalButtonText}>Submit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={design.modalButton}
                onPress={() => setShowPhoneModal(false)}>
                <Text style={design.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
      {drawerVisible && (
        <Animated.View
          style={[
            styles.drawerContainer,
            {transform: [{translateX: drawerAnimation}]},
          ]}>
          <Pressable style={styles.overlay} onPress={closeDrawer} />
          <View style={styles.drawerContent}>
            <TouchableOpacity onPress={closeDrawer} style={styles.closeIcon}>
              <Image source={Images.close} style={{height: 20, width: 20}} />
            </TouchableOpacity>
            <Text style={styles.drawerHeader}>Menu</Text>
            {/* Drawer Items */}
            <TouchableOpacity
              onPress={ContactUs}
              style={styles.drawerItemContainer}>
              <View style={styles.drawerItemContent}>
                <Image
                  source={Images.contracticon}
                  style={{height: 20, width: 20}}
                />
                <Text style={styles.drawerItemText}>Contact Us</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={Terms}
              style={styles.drawerItemContainer}>
              <View style={styles.drawerItemContent}>
                <Image
                  source={Images.contracticon1}
                  style={{height: 20, width: 20}}
                />
                <Text
                  style={styles.drawerItemText}>{'Terms & Conditions'}</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={privacy}
              style={styles.drawerItemContainer}>
              <View style={styles.drawerItemContent}>
                <Image
                  source={Images.contracticon2}
                  style={{height: 20, width: 20}}
                />
                <Text style={styles.drawerItemText}>Privacy-Policy</Text>
              </View>
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    // padding: 25,
    // paddingHorizontal:20,
    // paddingHorizontal: 15,
    backgroundColor: 'white',
  },
  backgroundVideo: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  drawerContainer: {
    width: '70%',
    backgroundColor: 'white',
    padding: 20,
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0, // Position on the left side
    elevation: 5,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  closeIcon: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  drawerContent: {
    flex: 1,
  },
  drawerHeader: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  drawerItemContainer: {
    paddingVertical: 10,
  },
  drawerItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  drawerItemText: {
    marginLeft: 10,
    fontSize: 18,
  },
  backgroundImage: {
    width: '100%',
    height: 200, // Adjust height as needed
  },
  overlay: {
    flexDirection: 'row',
    // alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    // height: '100%',
    marginTop: -30,
  },
  leftImage: {
    width: 170, // Adjust size as needed
    height: 170, // Adjust size as needed
    resizeMode: 'contain',
  },
  textContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  rightText: {
    fontSize: 18,
    color: '#fff',
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  tab: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: 'black',
    backgroundColor: 'white',
    alignItems: 'center',
    alignSelf: 'center',
  },
  activeTab: {
    backgroundColor: '#333333',
    color: '#333333',
  },
  options: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.5,
    shadowRadius: 3.84,
    elevation: 5,
  },
  optionContainer: {
    flex: 1,
    alignItems: 'center',
    borderRadius: 8,
  },
  option: {
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    fontSize: 14,
    color: '#333333',
  },
  activeOption: {
    backgroundColor: '#007bff',
    color: '#ffffff',
  },
  optionIcon: {
    height: 35,
    width: 90,
    marginBottom: 1,
  },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  // tabs1: {
  //     flexDirection: 'row',
  //     justifyContent: 'space-between',
  //     borderRadius: 12,
  //     position:'absolute',
  //     marginTop:150,
  //     alignSelf:'center'
  // },
  // tab1: {
  //     alignItems: 'center',
  //     borderBottomWidth: 2,
  //     borderBottomColor: 'transparent',
  //     borderWidth: 1,
  //     margin: 5,
  //     borderRadius: 20,
  //     backgroundColor: '#f0f0f0',
  //     width:100,
  //     height:100
  // },
  // selectedTab: {
  //     // borderBottomColor: 'blue',
  //     backgroundColor: '#007bff',
  // },
  // tabText: {
  //     fontFamily: Fonts.ManropeRegular,
  //     fontSize: 12,
  //     color:'#113D97',
  //     fontWeight:'bold',
  //     position:'absolute',
  //     bottom:10
  // },
  tabs1: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    position: 'absolute',
    marginTop: 150,
  },
  tab1: {
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    borderWidth: 1,
    margin: 5,
    borderRadius: 20,
    backgroundColor: '#f0f0f0', // Default background color
    width: 100,
    height: 100,
  },
  gradientBackground: {
    alignItems: 'center',
    borderRadius: 20, // Apply the same border radius to the gradient
    paddingHorizontal: 10,
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  tabText: {
    color: '#003366',
    fontSize: 14,
    marginBottom: 10,
  },
  selectedTab: {
    borderBottomColor: '#3b5998', // Optional styling for the selected tab
  },

  scrollableBanner: {
    marginVertical: 10,
  },
  bannerItem: {
    width: 300,
    height: 150,
    marginHorizontal: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    // padding: 10,
    alignItems: 'center',
  },
  videoPlayer: {
    width: '100%',
    height: 300,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  bannerText: {
    marginTop: 10,
    fontSize: 16,
    textAlign: 'center',
  },

  bannerItem1: {
    width: 300,
    height: 150,
    marginHorizontal: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    overflow: 'hidden', // This ensures the border radius is applied to the image
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative', // This allows absolute positioning of the overlay
    marginLeft: 10,
  },
  bannerImage1: {
    width: '100%',
    height: '100%',
    borderRadius: 12, // Ensure the image has rounded corners
  },
  overlay1: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-start', // Align items at the top
    alignItems: 'flex-start', // Align items to the left
    padding: 10, // Optional padding for better text positioning
    backgroundColor: 'rgba(0, 0, 0, 0.2)', // Semi-transparent black overlay
  },
  bannerText1: {
    color: '#fff', // White text color
    fontSize: 14, // Smaller font size
    textAlign: 'left',
    width: '40%',
    fontFamily: Fonts.ManropeRegular,
  },
  scrollableMedia: {
    marginVertical: 10,
  },
  mediaItem: {
    width: 3000,
    height: 200,
    marginHorizontal: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    overflow: 'hidden',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
  },
  media: {
    width: '100%',
    height: 200, // Set height for video
  },
  singleBanner: {
    backgroundColor: '#d0f0fd',
    padding: 20,
    marginVertical: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  bannerDescription: {
    fontSize: 18,
    textAlign: 'center',
  },
});
const design = StyleSheet.create({
  container: {
    margin: 5,
  },
  locationPicker: {
    width: '100%',
    alignItems: 'center',
  },
  locationItem: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginVertical: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  locationIcon: {
    marginRight: 10,
    width: 20,
    height: 20,
    tintColor: 'blue',
  },
  locationInput: {
    flex: 1,
    color: '#666',
    fontSize: 16,
    height: '100%',
    fontFamily: Fonts.ManropeRegular,
  },
  suggestionList: {
    position: 'absolute',
    top: 60, // Adjust if necessary
    width: '99%',
    backgroundColor: '#fff',
    borderRadius: 8,
    maxHeight: 200,
    zIndex: 1000,
  },
  suggestionItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
  },
  suggestionText: {
    color: '#333',
    fontFamily: Fonts.ManropeRegular,
  },
  inputGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 2,
  },
  icon: {
    width: '20%',
  },
  iconImage: {
    width: 50,
    height: 50,
  },
  dateText: {
    // flex: 1,
    color: '#666',
    fontSize: 16,
    fontFamily: Fonts.ManropeRegular,
    // padding: 10,
    backgroundColor: '#fff',
    // borderRadius: 10,
    shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 3,
    // elevation: 5,
  },
  searchButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: Fonts.ManropeBold,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
  },
  timeItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  timeText: {
    fontSize: 16,
    textAlign: 'center',
    fontFamily: Fonts.ManropeBold,
  },
  closeButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#007BFF',
    borderRadius: 5,
  },
  closeButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontFamily: Fonts.ManropeBold,
  },
  datePicker: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  timePicker: {
    flex: 1,
    marginLeft: 10,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },

  modalContainer1: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent1: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 12,
    marginBottom: 10,
    textAlign: 'center',
    fontFamily: Fonts.ManropeBold,
  },
  modalInput: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    width: '100%',
    paddingVertical: 5,
    marginBottom: 20,
    fontFamily: Fonts.ManropeBold,
  },
  modalButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    marginVertical: 5,
    width: '100%',
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: Fonts.ManropeBold,
  },
});

export default HomeStayHome;
