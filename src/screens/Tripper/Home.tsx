import DatePicker from 'react-native-date-picker';
import { Dropdown } from 'react-native-element-dropdown';
import Geolocation from '@react-native-community/geolocation';
import * as Yup from 'yup';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  BackHandler,
  FlatList,
  Image,
  ImageBackground,
  Keyboard,
  Linking,
  Modal,
  PermissionsAndroid,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import ToggleSwitch from 'toggle-switch-react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import FastImage from 'react-native-fast-image';
import Toast from 'react-native-toast-message';
import { Fonts } from '../../assets/fonts';
import { Images } from '../../assets/images';
import { Routes } from '../../navigation/routes';
import ProgressBarView from '../../components/ProgressBarView';
import { activeBaseURL, googleMapApiKey, olaApi, url } from '../../constants/apiConstant';
import axiosCall from '../../network/api';
import { Icons } from '../../assets/icons';
import { R } from '../../constants/valueConstants';
import PhoneModal from '../../components/PhoneModal';
import { validatePhoneNumber } from '../../utils/helper';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setData } from '../../constants/comman';
import { Constants } from '../../utils/constants';
const tempPhoneNumber = '8123456789';
const Home = ({ navigation }: any) => {
  const [location, setLocation] = useState({
    latitude: 0,
    longitude: 0,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [airportLatLong, setAirportLatLong] = useState({
    latitude: 13.199379,
    longitude: 77.710136,
  });
  const [index, setIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const drawerAnimation = useRef(new Animated.Value(-300)).current; // Start offscreen
  const [travelDirection, setTravelDirection] = useState(true);

  const [pickUpLocation, setPickUpLocation] = useState('');
  const [locationLocation, setlocationLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('');
  const [startDate, setStartDate] = useState(new Date()) as any;
  const [startDateEnd, setStartDateEnd] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showDatePickerEnd, setShowDatePickerEnd] = useState(false);
  const [pickUpSuggestions, setPickUpSuggestions] = useState([]);
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [dropSuggestions, setDropSuggestions] = useState([]);
  const [distanceInMeters, setDistanceInMeters] = useState(0);
  const [dropItem, setDropItem] = useState({});
  const [duration, setDuration] = useState('');
  const [filteredPickUpSuggestions, setFilteredPickUpSuggestions] = useState(
    [],
  );
  const [filteredLocationSuggestions, setFilteredLocationSuggestions] =
    useState([]);
  const [filteredDropSuggestions, setFilteredDropSuggestions] = useState([]);
  const [selectedPickUp, setSelectedPickUp] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [selectedDrop, setSelectedDrop] = useState<string | null>(null);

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
  const [selectedTab, setSelectedTab] = useState('Car Rentals');
  const [showDropdown, setShowDropdown] = useState(false);
  const [rentDuration, setRentDuration] = useState(null);
  const [error, setError] = useState('');
  const phoneInputRef = useRef<TextInput>(null);
  const pickupinputRef = useRef<TextInput>(null);
  const dropinputRef = useRef<TextInput>(null);
  const inputRefs = [pickupinputRef, dropinputRef];

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const imageTextPairs = [
    { image: Images.c1, text: 'Escape the City, Escape the Stress' },
    { image: Images.c2, text: 'Weekend Getaway? We\'ve Got the Ride!' },
    { image: Images.c3, text: 'Nandi Hills, Coorg, Mysore... Where to Next?' },
  ];
  const [shiftAnim] = useState(new Animated.Value(0));

  React.useEffect(() => {
    requestLocationPermission();
  }, []);
  useEffect(() => {
    const interval = setInterval(() => {
      fadeOutIn();
      setIndex(prevIndex => (prevIndex + 1) % imageTextPairs.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

    useEffect(() => {
    // Hardware back press handler
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        const anyFocused = inputRefs.some((ref) => ref.current?.isFocused());
        if (anyFocused) {
          Keyboard.dismiss(); // hide keyboard
          handleBlur();       // remove focus and animate
          return true;        // prevent default back navigation
        }
        return false; // allow default back navigation
      }
    );

    // Optional: listen to keyboard hide event
    const keyboardListener = Keyboard.addListener('keyboardDidHide', () => {
      handleBlur();
    });

    return () => {backHandler.remove();
      keyboardListener.remove();
    };
  }, []);

  const handleFocus = (type) => {
    if (type === 'drop') {
      setFilteredPickUpSuggestions([]);
      setPickUpSuggestions([]);
    } else {
      setFilteredDropSuggestions([]);
      setDropSuggestions([]);
    }

    Animated.timing(shiftAnim, {
      toValue: -200, // shift entire screen up by 200
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const handleBlur = () => {
    setFilteredPickUpSuggestions([]);
    setPickUpSuggestions([]);
    setFilteredDropSuggestions([]);
    setDropSuggestions([]);
  // Blur all inputs
    inputRefs.forEach((ref) => ref.current?.blur());

    // Animate only if current shift is not 0 and no input is focused
    shiftAnim.stopAnimation((currentValue) => {
      setTimeout(() => {
        const anyFocused = inputRefs.some((ref) => ref.current?.isFocused());
        if (currentValue !== 0 && !anyFocused) {
          Animated.timing(shiftAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }).start();
        }
      }, 10);
    });
  };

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

  const rentDurationSlots = [
    { label: '4 hours', value: '4' },
    { label: '8 hours', value: '8' },
    { label: '12 hours', value: '12' },
  ];

  const options = [
    { label: 'Airport Cabs', icon: Icons.airport },
    { label: 'Local', icon: Icons.sedan },
    { label: 'Outstation', icon: Icons.outstation },
    // {label: 'Outstation Round', icon: Icons.outstationRound},
  ];

  useFocusEffect(
    useCallback(() => {
      // reset to default when Home screen is focused
      setSelectedTab('Car Rentals');
    }, [])
  );

  const handleTabPress = tab => {
    // console.log('clicked on tab', tab);
    setSelectedTab(tab);
    if (tab === 'Holiday Homes') {
      navigation.navigate('HolidayHomes');
    }
  };

  const [selectedOption, setSelectedOption] = useState(options[0].label);

  const requestLocationPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'This app needs location permission to access your location.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        // console.log('check permission status', granted);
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
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Open Settings',
                onPress: () => Linking.openSettings(),
              },
            ],
            { cancelable: false },
          );
        }
      } else {
        getCurrentLocation();
      }
    } catch (err) {
      console.log('Error requesting location permission', err);
    }
  };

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
        setLocation(region);
        setData(Constants.Storage.CurrentLocation, region);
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

  const ShowDatePickerStart = () => setShowDatePicker(true);

  const ShowDatePickerEnd = () => setShowDatePickerEnd(true);

  const fetchSuggestionsDROP = async (query, isPickUp) => {
    try {
      const response = await axiosCall.get(
        `${olaApi.places}autocomplete?input=${query}&api_key=${googleMapApiKey}`,
      );
      // console.log('getting::', response?.data);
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
        // console.log(
        //   'formasetAddress',
        //   result.results[0]?.address_components[2]?.short_name,
        // );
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
    let latitude = location?.latitude;
    let longitude = location?.longitude;
    let radius = 30000;
    if(!isPickUp && selectedOption === 'Airport Cabs'){
      latitude = airportLatLong.latitude;
      longitude = airportLatLong.longitude;
      radius = 80000;
    }else if(!isPickUp && selectedOption === 'Outstation'){
      radius = 500000;
    }

    let url = `${olaApi.places}autocomplete?input=${query}&location=${latitude},${longitude}&radius=${radius}&api_key=${googleMapApiKey}`;

    if(selectedOption === 'Airport Cabs'){
      url = `${olaApi.places}autocomplete?input=${query}&location=${latitude},${longitude}&radius=${radius}&strictbounds=true&api_key=${googleMapApiKey}`;
    }
    try {

      const response = await axiosCall.get(
        url
      );

      // console.log('gettingpickup:::', response?.data);
      const suggestions = response.data?.predictions?.map(prediction => ({
        label: prediction.structured_formatting.main_text,
        value: prediction.structured_formatting.secondary_text,
        place_id: prediction.place_id,
        location: prediction.geometry.location,
        distanceInMeter: prediction.distance_meters,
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
      const response = await axiosCall.get(activeBaseURL + url.getCities);
      const cities = response.data;

      const filteredCities = cities.filter(city =>
        city.toLowerCase().includes(query.toLowerCase()),
      );
      const suggestions = filteredCities.map(city => ({
        label: city,
        value: city,
        place_id: null, // No place_id available in the new API response
        location: null, // No location information available in the new API response
      }));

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
      fetchSuggestions(text, false);
    } else {
      setDropSuggestions([]);
      setDropSearch('');
      setFilteredDropSuggestions([]);
    }
  };

  const setDefaultTime = () => {
    const currentTime = new Date(); // Get the current date and time

    // Calculate the start time (60 minutes from now)
    const startTime = new Date(currentTime);
    startTime.setMinutes(currentTime.getMinutes() + 120); // Add 60 minutes

    // Calculate the end time (4 hours from now)
    const endTime = new Date(currentTime);
    endTime.setHours(currentTime.getHours() + 4); // Add 4 hours

    // Format the start time as HH:MM
    const startHours = String(startTime.getHours()).padStart(2, '0'); // Format hours
    const startMinutes = String(startTime.getMinutes()).padStart(2, '0'); // Format minutes
    const formattedStartTime = `${startHours}:${startMinutes}`; // Combine hours and minutes

    // Format the end time as HH:MM
    const endHours = String(endTime.getHours()).padStart(2, '0'); // Format hours
    const endMinutes = String(endTime.getMinutes()).padStart(2, '0'); // Format minutes
    const formattedEndTime = `${endHours}:${endMinutes}`; // Combine hours and minutes
    console.log('formattedStartTime::', formattedStartTime);
    // Set the selected times
    setSelectedTime(formattedStartTime); // Set the selected start time
    setSelectedTimeEnd(formattedEndTime); // Set the selected end time
  };

  // Use useEffect to set the default times when the component mounts
  useEffect(() => {
    setDefaultTime();
  }, []);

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

  const handleSelectDrop = async item => {
    setDropLocation(item?.label);
    setSelectedDrop(item?.label);
    setDistanceInMeters(item?.distanceInMeter);
    setDropItem(item);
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

  const addPhone = async () => {
    // Define the common validation checks
    const validationErrors = [
      {
        condition: selectedTab !== 'Holiday Homes' && !selectedPickUp,
        message: 'Please select a pickup location.',
      },
      {
        condition: selectedTab !== 'Holiday Homes' && !selectedDrop,
        message: 'Please select a drop location.',
      },
      {condition: !startDate, message: 'Please select a start date.'},
      {condition: !startDateEnd, message: 'Please select an end date.'},
      {
        condition: selectedTab !== 'Holiday Homes' && !selectedTime,
        message: 'Please select a start time.',
      },
      {
        condition: selectedTab !== 'Holiday Homes' && !selectedTimeEnd,
        message: 'Please select an end time.',
      },
      {
        condition: adults + children + pets <= 0,
        message: 'Please enter at least one guest.',
      },
      {
        condition: selectedTab === 'Holiday Homes' && !locationLocation,
        message: 'Please select a location.',
      },
      {
        condition: adults < 1 || adults > 60,
        message: 'Number of guests must be between 1 and 60',
      },
    ];

    for (const {condition, message} of validationErrors) {
      if (condition) {
        Toast.show({
          type: 'error',
          text1: `${message}`,
          position: 'top',
        });
        return;
      }
    }
    // setShowPhoneModal(true);
    // Instead of showing phone modal, get stored user data
    try {
      setIsLoading(true);
      const userString = await AsyncStorage.getItem('USER');
      const user = userString ? JSON.parse(userString) : null;

      // if (!user || !user.contact) {
      //   Toast.show({
      //     type: 'error',
      //     text1: 'User information not found. Please login again.',
      //     position: 'top',
      //   });
      //   navigation.navigate('MobileSignup');
      //   return;
      // }

      if (selectedTab !== 'Holiday Homes') {
        const payload = {
          pickup: pickUpLocation,
          drop: dropLocation,
          start_date: startDate.toISOString(),
          end_date: startDateEnd.toISOString(),
          start_time: selectedTime,
          end_time: selectedTimeEnd,
          passenger_count: adults,
          contact: user?.contact || tempPhoneNumber, // Use stored phone number
        };

        console.log('Payload:', payload);

        const response = await axiosCall.post(
          activeBaseURL + url.showVehicles,
          payload,
        );

        setTimeout(() => {
          setIsLoading(false);
          navigation.navigate(Routes.Cars, {
            type: selectedOption,
            passenger: adults,
            pickUpLocation: selectedPickUp,
            dropLocation: selectedDrop,
            startDate: startDate,
            startDateEnd: startDateEnd,
            selectedTime,
            navigation,
            distanceInMeters,
            dropItem,
          });
        }, 200);
      } else {
        const payload = {
          location: locationLocation,
          check_in_date: startDate.toISOString(),
          check_out_date: startDateEnd.toISOString(),
          guest_count: adults,
          contact: user?.contact || tempPhoneNumber, // Use stored phone number
        };

        const response = await axiosCall.post(
          activeBaseURL + url.showProperties,
          payload,
        );

        setTimeout(() => {
          setIsLoading(false);
          navigation.navigate(Routes.HomeStays, {
            passenger: adults,
            pickUpLocation: locationLocation,
            dropLocation: selectedDrop,
            startDate,
            startDateEnd,
            selectedTime,
            navigation,
          });
        }, 1000);
      }
    } catch (APIerror) {
      console.error('Error:', APIerror);
      setIsLoading(false);
      Toast.show({
        type: 'error',
        text1: 'Failed to submit the request. Please try again.',
        position: 'top',
      });
    }
  };

  const generateTimeIntervals = () => {
    const intervals = [];
    const currentTime = new Date();
    currentTime.setMinutes(currentTime.getMinutes() + 120); // Start time 12..0 minutes from now

    // Set the starting hour and minute
    let startHour = currentTime.getHours();
    let startMinute = Math.ceil(currentTime.getMinutes() / 15) * 15;

    // If starting minute is 60, increment hour and reset minutes to 0
    if (startMinute === 60) {
      startHour += 1;
      startMinute = 0;
    }

    for (let hour = startHour; hour < 24; hour++) {
      for (let min = startMinute; min < 60; min += 15) {
        const time = `${hour.toString().padStart(2, '0')}:${min
          .toString()
          .padStart(2, '0')}`;
        intervals.push(time);
      }
      startMinute = 0; // Reset startMinute for subsequent hours
    }

    return intervals;
  };

  const timeIntervals = generateTimeIntervals();

  const handleTimeSelect = (time: any) => {
    // console.log('time check ', time);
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

  const handleDateChange = (selectedDate) => {
    const currentDate = selectedDate || startDate;
    setStartDate(currentDate);
    // setStartDateEnd(currentDate);
  };
  const handleDateChangeEnd = (selectedDate) => {
    const start = new Date(startDate);
    const end = new Date(selectedDate);
    const now = new Date();

    if (end <= now) {
      Toast.show({
        type: 'error',
        text1: 'End date must be in the future.',
        position: 'top',
      });
      return;
    }

    if (end < start) {
      Toast.show({
        type: 'error',
        text1: 'End date must be after start date.',
        position: 'top',
      });
      return;
    }

    setStartDateEnd(end);
  };

  const handlePhoneNumberChange = text => {
    setPhoneNumber(text);
  };

  const handlePhoneModalSubmit = async () => {
    if (!validatePhoneNumber(phoneNumber || tempPhoneNumber)) {
      Alert.alert('Invalid phone number', 'Please enter a valid phone number.');
      return;
    }
    setIsLoading(true);
    if (selectedTab !== 'Holiday Homes') {
      try {
        let payload = {
          pickup: pickUpLocation,
          drop: dropLocation,
          start_date: startDate.toISOString(),
          end_date: startDateEnd.toISOString(),
          start_time: selectedTime,
          end_time: selectedTimeEnd,
          passenger_count: adults,
          contact: phoneNumber || tempPhoneNumber,
        };

        const response = await axiosCall.post(
          activeBaseURL + url.showVehicles,
          payload,
        );
        setShowPhoneModal(false);
        setTimeout(() => {
          setIsLoading(false);
          navigation.navigate(Routes.Cars, {
            type: selectedOption,
            passenger: adults,
            pickUpLocation: selectedPickUp,
            dropLocation: selectedDrop,
            startDate: startDate,
            startDateEnd: startDateEnd,
            selectedTime,
            navigation,
            distanceInMeters,
            dropItem,
          });
        }, 200);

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
          contact: phoneNumber || tempPhoneNumber,
        };
        const response = await axiosCall.post(
          activeBaseURL + url.showProperties,
          payload,
        );
        setShowPhoneModal(false);
        setTimeout(() => {
          setIsLoading(false);
          navigation.navigate(Routes.HomeStays, {
            passenger: adults,
            pickUpLocation: locationLocation,
            dropLocation: selectedDrop,
            startDate,
            startDateEnd,
            selectedTime,
            navigation,
          });
        }, 1000);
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


  const guestSchema = Yup.number()
    .required('Guest count is required')
    .min(1, 'Must be at least 1 guest')
    .max(60, 'Cannot exceed 60 guests')
    .typeError('Please enter a number');


  const validateGuestCount = async () => {
    try {
      setError('');
      // Validate guest count (convert string to number for Yup)
      await guestSchema.validate(Number(adults));
    } catch (validationError) {
      setError(validationError.message);
    }
  };

  useEffect(() => {
    if (showPhoneModal && phoneInputRef.current) {
      phoneInputRef.current.focus();
    }
  }, [showPhoneModal]);

  useEffect(() => {
    if (selectedOption === 'Airport Cabs') {
      if (travelDirection) {
        // From Airport: pickup is fixed, user inputs drop
        setPickUpLocation('Kempegowda International Airport');
        setSelectedPickUp('Kempegowda International Airport');
        setDropLocation('');
        setSelectedDrop(null);
      } else {
        // To Airport: user inputs pickup, drop is fixed
        setDropLocation('Kempegowda International Airport');
        setSelectedDrop('Kempegowda International Airport');
        setPickUpLocation('');
        setSelectedPickUp(null);

      }
    } else {
      // Reset both locations if not 'Airport Cabs'
      setPickUpLocation('');
      setSelectedPickUp(null);
      setDropLocation('');
      setSelectedDrop(null);
    }
  }, [travelDirection, selectedOption]);

    const dismissKeyboard = () => {
    Keyboard.dismiss();
    handleBlur();
  };

  return (
    <>
  <TouchableWithoutFeedback style={{flex: 1}} onPress={dismissKeyboard}>
      <KeyboardAwareScrollView
        // snapToOffsets={200}
        style={styles.container}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
        // contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          style={[{ flex: 1 }, { transform: [{ translateY: shiftAnim }] }]}
        >
          {/* <ScrollView keyboardShouldPersistTaps="handled" style={styles.container} showsVerticalScrollIndicator={false}> */}
          <ProgressBarView visible={isLoading} />
          <ImageBackground
            source={Images.banner} // Background banner
            style={styles.backgroundImage}
            resizeMode="cover">
            {/* <TouchableOpacity
            onPress={openDrawer}
            style={{position: 'absolute', left: 10, top: 10}}>
            <Image
              source={Images.menu}
              style={{width: 35, height: 35, tintColor: 'white'}}
            />
          </TouchableOpacity> */}

            <>
              {/* This View is for the address and location pin commented as of now */}
              <View
                style={{
                  // backgroundColor: '#007AFF',
                  backgroundColor: 'transparent',
                  height: 30,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'flex-end',
                  marginTop: 10,
                  marginRight: 10,
                  borderRadius: 20,
                  paddingHorizontal: 10,
                  // shadowColor: '#000',
                  // shadowOffset: {width: 0, height: 2},
                  // shadowOpacity: 0.3,
                  // shadowRadius: 5,
                  // elevation: 5,
                  // borderWidth: 0.5,
                  // borderColor: 'white',
                }}>
                {/* <Image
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
              </Text> */}
              </View>

              <View style={styles.overlay}>
                <Image
                  source={imageTextPairs[index].image}
                  style={styles.leftImage}
                />

                <Animated.View
                  style={[
                    styles.textContainer,
                    { opacity: fadeAnim, marginTop: 35 },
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

          <View style={styles.selectorContainer}>
            {['Car Rentals', 'Bus Hire', 'Holiday Homes'].map((option, index) => {
              const isSelected = selectedTab === option;
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.selectorOption, isSelected && styles.selectorOptionActive]}
                  onPress={() => handleTabPress(option)}
                >
                  <Image
                    source={
                      option === 'Car Rentals'
                        ? Icons.car
                        : option === 'Bus Hire'
                        ? Icons.bus
                        : Icons.villa1
                    }
                    style={styles.selectorIcon}
                  />
                  <View style={styles.textUnderlineWrapper}>
                    <Text style={[styles.selectorLabel, isSelected && styles.selectorLabelActive]}>
                      {option}
                    </Text>
                    {isSelected && (<View style={styles.dynamicUnderline} />)}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>


          {/* <View style={{ marginTop: 60 }} /> */}

          {selectedTab !== 'Holiday Homes' && (
            <View style={styles.tripCardContainer}>
              <View style={styles.optionsRow}>
                {options.map((option, index) => {
                  const isSelected = selectedOption === option.label;

                  return (
                    <TouchableOpacity
                      key={index}
                      style={styles.optionTouchable}
                      onPress={() => setSelectedOption(option.label)}
                    >
                      <View style={[styles.optionContainers, isSelected && styles.selectedOption]}>
                        <Image
                          source={option.icon}
                          resizeMode="contain"
                          style={[
                            styles.optionIcons,
                            { width: option.label === 'Airport Cabs' ? 30 : 40 },
                          ]}
                        />
                        {/* Label and underline wrapper */}
                        <View style={styles.textUnderlineWrapper}>
                          <Text style={[styles.selectorLabel, isSelected && styles.selectorLabelActive]}>
                            {option.label}
                          </Text>
                          {isSelected && (
                            <View style={styles.dynamicUnderline} />
                          )}
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}

          {selectedTab !== 'Holiday Homes' && selectedOption === 'Airport Cabs' && (
            <View style={styles.toggle}>
              <Text style={{ color: '#444444', fontFamily: Fonts.ManropeRegular }}>
                Travel to Airport
              </Text>
              <ToggleSwitch
                isOn={travelDirection}
                onColor="#0056FB"
                offColor="#ccc"
                onToggle={isOn => setTravelDirection(isOn)}
              />
              <Text style={{ color: '#444444', fontFamily: Fonts.ManropeRegular }}>
                Travel from Airport
              </Text>
            </View>
          )}

          {/* <Search navigation={navigation} selectedOption={selectedOption} selectedTab={selectedTab} travelDirection={travelDirection} /> */}

          {/* start of search component  */}
          <View style={{ paddingHorizontal: 10, marginTop: 10 }}>
            <View style={design.locationPicker}>
              {selectedTab !== 'Holiday Homes' && (
                <>
                  <View style={design.locationItem}>
                    <Image
                      source={Icons.locationPin}
                      resizeMode="contain"
                      style={design.locationIcon}
                    />
                    <TextInput
                      ref={pickupinputRef}
                      style={design.locationInput}
                      placeholder="Pickup Location"
                      placeholderTextColor="#808080"
                      value={
                        selectedOption === 'Airport Cabs'
                          ? (travelDirection ? 'Kempegowda International Airport' : pickUpLocation)
                          : pickUpLocation
                      }
                      onChangeText={handlePickUpChange}
                      onBlur={() => {
                      setTimeout(() => {
                        const anyFocused = inputRefs.some(
                          (ref) => ref.current?.isFocused()
                        );
                        if (!anyFocused) {handleBlur();}
                      }, 10);
                    }}
                      onFocus={() => { handleFocus('pickup'), handlePickUpSearch(pickUpSearch); }} // Add onFocus to trigger search
                      editable={
                        selectedOption === 'Airport Cabs'
                          ? !travelDirection
                          : true
                      }
                    />
                  </View>
                  {pickUpSuggestions?.length > 0 && (
                    <ScrollView
                      keyboardShouldPersistTaps="handled"
                      nestedScrollEnabled={true}
                      style={[design.suggestionList]}>
                      {filteredPickUpSuggestions.map(item => (
                        <TouchableOpacity
                          key={item?.place_id}
                          onPress={() => handleSelectPickUp(item)}
                          style={design.suggestionItem}>
                          <Text style={design.suggestionText}>{item?.label}</Text>
                          <Text numberOfLines={1} style={design.suggestionText1}>{item?.value}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  )}
                </>
              )}

              {selectedTab === 'Holiday Homes' && (
                <>
                  <View style={design.locationItem}>
                    <Image
                      source={Icons.locationPin}
                      resizeMode="contain"
                      style={design.locationIcon}
                    />
                    <TextInput
                      style={design.locationInput}
                      placeholder="Location"
                      placeholderTextColor="#808080"
                      value={locationLocation}
                      onChangeText={handleLocationChange}
                      onFocus={() => handleLocationSearch(pickUpSearch)}
                    />
                  </View>
                  {pickUpSuggestions?.length > 0 && (
                    <ScrollView
                      keyboardShouldPersistTaps="handled"
                      nestedScrollEnabled={true}
                      style={[design.suggestionList, { height: 200, marginTop: 150 }]}>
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
                  <View style={styles.rowContainer}>
                    <View style={styles.dateBlockColumn}>
                      <Text style={styles.dateLabel}>Check-in Date</Text>
                      <TouchableOpacity
                        style={styles.datePicker}
                        onPress={ShowDatePickerStart}>
                        <Image
                          source={Icons.calendar}
                          resizeMode="contain"
                          style={styles.calendarIcon}
                        />
                        <Text style={styles.dateValue}>
                          {startDate ? startDate.toDateString() : 'Select Date'}
                        </Text>
                      </TouchableOpacity>
                    </View>

                    <View style={styles.dateBlockColumn}>
                      <Text style={styles.dateLabel}>Check-out Date</Text>
                      <TouchableOpacity
                        style={styles.datePicker}
                        onPress={ShowDatePickerEnd}>
                        <Image
                          source={Icons.calendar}
                          resizeMode="contain"
                          style={styles.calendarIcon}
                        />
                        <Text style={styles.dateValue}>
                          {startDateEnd.toDateString()}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </>
              )}

              {locationSuggestions?.length > 0 && (
                <FlatList
                  data={filteredLocationSuggestions}
                  keyExtractor={item => item?.id}
                  renderItem={({ item }) => (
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

              {selectedTab !== 'Holiday Homes' && (
                <View style={design.locationItem}>
                  <Image
                    source={Icons.locationPin}
                    resizeMode="contain"
                    style={design.locationIcon}
                  />
                  <TextInput
                    ref={dropinputRef}
                    style={design.locationInput}
                    placeholder="Drop Location"
                    placeholderTextColor="#808080"
                    value={
                      selectedOption === 'Airport Cabs'
                        ? (travelDirection ? dropLocation : 'Kempegowda International Airport')
                        : dropLocation
                    }
                    onChangeText={handleDropChange}
                    onBlur={() => {
                    setTimeout(() => {
                      const anyFocused = inputRefs.some(
                        (ref) => ref.current?.isFocused()
                      );
                      if (!anyFocused) {handleBlur();}
                    }, 10);
                  }}
                    onFocus={() => { handleFocus('drop'), handleDropSearch(dropSearch); }}
                    editable={
                      selectedOption === 'Airport Cabs'
                        ? travelDirection
                        : true
                    }
                  />
                </View>
              )}

              {dropSuggestions?.length > 0 && (
                <ScrollView
                  keyboardShouldPersistTaps="handled"
                  nestedScrollEnabled={true}
                  style={[design.suggestionList, { height: 300, marginTop: 50 }]}>
                  {filteredDropSuggestions.map(item => (
                    <TouchableOpacity
                      key={item?.place_id}
                      onPress={() => handleSelectDrop(item)}
                      style={design.suggestionItem}>
                      <Text style={design.suggestionText}>{item?.label}</Text>
                      <Text numberOfLines={1} style={design.suggestionText1}>{item?.value}</Text>

                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}

            </View>

            <View style={styles.rowContainer}>
              {selectedTab !== 'Holiday Homes' && (
                <View style={styles.dateBlockColumn}>
                  <Text style={styles.dateLabel}>{selectedOption !== 'Outstation' ? 'Select Date' : 'Start Date'}</Text>
                  <TouchableOpacity
                    style={styles.datePicker}
                    onPress={ShowDatePickerStart}>
                    <Image
                      source={Icons.calendar}
                      resizeMode="contain"
                      style={styles.calendarIcon}
                    />
                    <Text style={styles.dateValue}>
                      {startDate ? startDate.toDateString() : 'Select Date'}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              {selectedTab !== 'Holiday Homes' && selectedOption !== 'Local' && selectedOption !== 'Airport Cabs' && (
                <View style={styles.dateBlockColumnLast}>
                  <Text style={styles.dateLabel}>End Date</Text>
                  <TouchableOpacity
                    style={styles.datePicker}
                    onPress={ShowDatePickerEnd}>
                    <Image
                      source={Icons.calendar}
                      resizeMode="contain"
                      style={styles.calendarIcon}
                    />
                    <Text style={styles.dateValue}>
                      {startDateEnd.toDateString()}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              {selectedTab !== 'Holiday Homes' && selectedOption === 'Local' && (
                <View style={styles.dateBlockColumnLast}>
                  <Text style={styles.dateLabel}>Rent Duration</Text>
                  <Dropdown
                    style={styles.dropdown}
                    placeholderStyle={styles.dropdownText}
                    containerStyle={styles.dropdownList}
                    selectedTextStyle={styles.dropdownText}
                    iconStyle={styles.dropdownIcon}
                    data={rentDurationSlots}
                    // maxHeight={150}
                    labelField="label"
                    valueField="value"
                    placeholder="Select Duration"
                    value={rentDuration}
                    onChange={(item) => {
                      setRentDuration(item.value);
                    }}
                    renderLeftIcon={() => (
                      <Image
                        source={Icons.clock}
                        resizeMode="contain"
                        style={styles.clockIcon}
                      />
                    )}
                  />
                </View>
              )}

              {selectedTab !== 'Holiday Homes' && selectedOption === 'Airport Cabs' && (
                <View style={styles.dateBlockColumnLast}>
                  <Text style={styles.dateLabel}>Select Time</Text>

                  <TouchableOpacity
                    style={styles.datePicker}
                    onPress={() => setShowTimeModal(true)}
                  >
                    <Image
                      source={Icons.clock}
                      resizeMode="contain"
                      style={styles.clockIcon}
                    />
                    <Text style={styles.dateValue}>
                      {selectedTime ? `Pickup Time: ${selectedTime}` : 'Pick a Time'}
                    </Text>
                  </TouchableOpacity>

                  {/* Render the modal only once in the root JSX (not multiple places) */}
                </View>
              )}
            </View>

            {showDatePicker && (
              <DatePicker
                modal
                open={showDatePicker}
                date={startDate}
                mode="date"
                minimumDate={new Date()}
                onConfirm={(date) => {
                  setShowDatePicker(false);
                  handleDateChange(date);
                }}
                onCancel={() => setShowDatePicker(false)}
              // textColor="#000"
              // fadeToColor="#fff"
              // androidVariant="iosClone"
              />
            )}
            {showDatePickerEnd && (
              <DatePicker
                modal
                open={showDatePickerEnd}
                date={startDateEnd}
                mode="date"
                minimumDate={startDate}
                onConfirm={(date) => {
                  setShowDatePickerEnd(false);
                  handleDateChangeEnd(date);
                }}
                onCancel={() => setShowDatePickerEnd(false)}
              />
            )}

            <View style={[design.locationItem, { margin: 0 }]}>
              {/* @ts-ignore */}
              <Image
                source={Images.guests}
                resizeMode="contain"
                style={design.guestsIcon}
              />
              <TextInput
                style={design.locationInput}
                placeholder="Number of Guest"
                placeholderTextColor="#808080"
                value={adults}
                onChangeText={setAdults}
                // onChangeText={(text) => {
                //   const number = parseInt(text, 10);
                //   if (!isNaN(number)) {
                //     if (number >= 1 && number <= 60) {
                //       setAdults(number);
                //       setError('');
                //     } else {
                //       setError('Guest count must be between 1 and 60');
                //     }
                //   } else {
                //     setAdults(0);
                //     setError('Please enter a valid number');
                //   }
                // }}
                keyboardType="numeric"
                maxLength={2}
                onBlur={validateGuestCount}
              // onFocus={() => handlePickUpSearch(pickUpSearch)} // Add onFocus to trigger search
              />
              {error ? <Text style={design.errorText}>{error}</Text> : null}
            </View>

            <TouchableOpacity
              style={[design.searchButton]}
              onPress={addPhone}>
              <Text style={design.searchButtonText}>Search</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            horizontal
            nestedScrollEnabled={true}
            showsHorizontalScrollIndicator={false}
            style={[styles.scrollableBanner, { marginLeft: 10 }]}>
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
                <View style={{ padding: 10, flex: 1, marginTop: -10 }}>
                  <Text
                    style={[
                      styles.bannerText,
                      {
                        fontSize: 12,
                        fontWeight: '700',
                        color: 'black',
                        textAlign: 'left',
                      },
                    ]}>
                    {banner.text}
                  </Text>
                </View>
                <View style={{ justifyContent: 'center', paddingRight: 10 }}>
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
            nestedScrollEnabled={true}
            keyboardShouldPersistTaps="handled"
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

          {/* <View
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
        </View> */}

          <Modal transparent animationType="slide" visible={showTimeModal}>
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <FlatList
                  data={timeIntervals}
                  keyExtractor={(item) => item}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.timeItem}
                      onPress={() => {
                        setSelectedTime(item);
                        setShowTimeModal(false);
                      }}
                    >
                      <Text style={styles.timeText}>{item}</Text>
                    </TouchableOpacity>
                  )}
                />
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowTimeModal(false)}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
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
                  renderItem={({ item }) => (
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
          <PhoneModal
          visible = {showPhoneModal}
          onRequestClose = {() => setShowPhoneModal(false)}
          text={`Kindly provide your phone number to access the ${selectedTab !== 'Holiday Homes' ? 'Car Rentals' : 'Holiday Homes'} details.`}
          ref ={phoneInputRef}
          inputValue={phoneNumber || tempPhoneNumber}
          onChangeText={handlePhoneNumberChange}
          onPress={handlePhoneModalSubmit}
          onPressCancel={() => setShowPhoneModal(false)}
          />
          {/* <Modal
            transparent={true}
            visible={showPhoneModal}
            onRequestClose={() => setShowPhoneModal(false)}>
            <View style={design.modalContainer1}>
              <View style={design.modalContent1}>
                <Text style={design.modalTitle}>
                  Kindly provide your phone number to access the{' '}
                  {selectedTab !== 'Holiday Homes' ? 'Car Rentals' : 'Holiday Homes'} details.
                </Text>
                <View style={styles.inputContainer}>
                  <Text style={styles.prefix}>+91</Text>
                <TextInput
                  ref={phoneInputRef}
                  autoFocus
                  style={styles.input}
                  placeholder="Phone Number"
                  placeholderTextColor="#808080"
                  keyboardType="phone-pad"
                  value={phoneNumber}
                  onChangeText={handlePhoneNumberChange}
                  maxLength={10}
                />
                </View>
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
          </Modal> */}
        </Animated.View>
      </KeyboardAwareScrollView>
              </TouchableWithoutFeedback>

      {drawerVisible && (
        <Animated.View
          style={[
            styles.drawerContainer,
            { transform: [{ translateX: drawerAnimation }] },
          ]}>
          <Pressable style={styles.overlay} onPress={closeDrawer} />
          <View style={styles.drawerContent}>
            <TouchableOpacity onPress={closeDrawer} style={styles.closeIcon}>
              <Image source={Images.close} style={{ height: 20, width: 20 }} />
            </TouchableOpacity>
            <Text style={styles.drawerHeader}>Menu</Text>
            {/* Drawer Items */}
            <TouchableOpacity
              onPress={ContactUs}
              style={styles.drawerItemContainer}>
              <View style={styles.drawerItemContent}>
                <Image
                  source={Images.contracticon}
                  style={{ height: 20, width: 20 }}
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
                  style={{ height: 20, width: 20 }}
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
                  style={{ height: 20, width: 20 }}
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
  dateBlock: {
    marginBottom: 16,
  },
  dateLabel: {
    fontSize: 16,
    paddingLeft: 5,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    borderRadius: 6,
    margin: 16,
  },
  prefix: {
    marginRight: 6,
    fontSize: 16,
    color: '#333',
  },
  input: {
    flex: 1,
    fontSize: 16,
    // borderBottomWidth: 1,
    // borderBottomColor: '#ccc',
    // width: '100%',
    // paddingVertical: 5,
    // marginBottom: 20,
    fontFamily: Fonts.ManropeBold,
  },
  datePicker: {
    flex: 1,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  dateValue: {
    fontSize: 14,
    color: '#666',
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
    gap: 16,
  },
  dateBlockColumn: {
    flex: 1,
  },
  dateBlockColumnLast: {
    flex: 1,
  },
  calendarIcon: {
    width: 20,
    height: 20,
  },
  dropdown: {
    padding: 10,
    borderColor: '#E0E0E0',
    borderWidth: 1,
    borderRadius: 10,
    // paddingHorizontal: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  dropdownText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 5,
  },
  dropdownIcon: {
    width: 20,
    height: 20,
    tintColor: '#999',
  },
  dropdownList: {
    maxHeight: 150,
    borderWidth: 1,
    fontSize: 14,
    borderColor: '#ccc',
    borderRadius: 6,
    backgroundColor: '#fff',
    marginTop: 5,
  },
  clockIcon: {
    width: 20,
    height: 20,
    tintColor: '#0056FB',
    marginRight: 8,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },

  modalContent: {
    width: '60%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    maxHeight: '50%',
    elevation: 5,
  },

  timeItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },

  timeText: {
    fontSize: 16,
    textAlign: 'center',
    fontFamily: Fonts?.ManropeBold || 'System',
  },

  closeButton: {
    marginTop: 16,
    backgroundColor: '#0056FB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: Fonts?.ManropeBold || 'System',
  },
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
  // overlay: {
  //   flex: 1,
  //   backgroundColor: 'rgba(0, 0, 0, 0.5)',
  // },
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
    fontSize: 24,
    color: '#fff',
    fontWeight: '800',
    fontFamily: 'Metropolis',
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
    gap: 10,
    marginVertical: 10,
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
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-around',
    // gap: 8,
    width: '100%',
    padding: 10,
    position: 'absolute',
    marginTop: 150,
    // backgroundColor: 'red',
  },
  tab1: {
    alignItems: 'center',
    // borderBottomWidth: 2,
    // borderBottomColor: 'transparent',
    // borderWidth: 1,
    // margin: 5,
    // borderRadius: 20,
    backgroundColor: '#f0f0f0', // Default background color
    width: 110,
    height: 90,
  },

  selectorContainer: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  // marginBottom: 10,
  margin: 10,
  backgroundColor: '#fff',
  borderRadius: 12,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 5,
  elevation: 4,
},

selectorOption: {
  alignItems: 'center',
  justifyContent: 'center',
  width: '30%',
  // paddingVertical: 8,
},

selectorOptionActive: {
  // Optional: backgroundColor if needed
},

selectorIcon: {
  width: 35,
  height: 35,
  // marginBottom: 4,
  tintColor: '#333',
},

selectorLabel: {
  fontSize: 12,
  color: '#333',
  fontFamily: Fonts.ManropeRegular,
},

selectorLabelActive: {
  fontWeight: 'bold',
  color: '#0056FB',
},

selectorUnderline: {
  marginTop: 4,
  height: 3,
  backgroundColor: '#0056FB',
  // width: 30,
  borderRadius: 2,
},


  gradientBackground: {
    alignItems: 'center',
    borderRadius: 20, // Apply the same border radius to the gradient
    // paddingHorizontal: 10,
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  tabText: {
    color: '#003366',
    fontSize: R.normal11,
    marginBottom: 10,
    textAlign: 'center',
  },
  selectedTab: {
    borderBottomColor: '#3b5998', // Optional styling for the selected tab
  },
  tripCardContainer: {
    backgroundColor: '#ffffff',
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 12,
    // paddingVertical: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },

  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  optionTouchable: {
    borderRadius: 10,
  },
  optionContainers: {
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    width: 100,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedOption: {
    backgroundColor: 'transparent', // or remove if same
  },
  optionIcons: {
    height: 35,
    width: 35,
    tintColor: '#333',
  },
  optionText: {
    color: '#333',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 0,
    // paddingBottom: 5,
    fontFamily: Fonts.ManropeRegular,
  },
  underline: {
    marginTop: 4,
    height: 4,
    width: 30,
    borderRadius: 2,
    backgroundColor: '#4B72FF',
  },
  textUnderlineWrapper: {
    alignItems: 'center', // centers the underline to text
  },
  dynamicUnderline: {
    marginTop: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#4B72FF',
    alignSelf: 'stretch', // makes it match text width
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
    fontSize: 20, // Smaller font size
    fontWeight: '800',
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
    gap: 10,
    alignItems: 'center',
  },
  locationItem: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 10,
    // marginVertical: 5,
    shadowColor: '#000',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  locationIcon: {
    marginTop: 8,
    width: 35,
    height: 35,
  },
  locationInput: {
    flex: 1,
    color: '#666',
    fontSize: 16,
    height: '100%',
    fontFamily: Fonts.ManropeRegular,
  },
  suggestionList: {
    borderWidth: 0.5,
    borderColor: '#ccc',
    position: 'absolute',
    top: 55, // Adjust if necessary
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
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
  suggestionText1: {
    color: 'lightgrey',
    fontFamily: Fonts.ManropeRegular,
  },
  inputGroup: {
    flexDirection: 'column',
  },
  icon: {
    width: '20%',
  },
  iconImage: {
    width: 50,
    height: 50,
  },
  guestsIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
    tintColor: '#0056FB',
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
  errorText: {
    color: 'red',
    // marginTop: 5,
  },
  searchButton: {
    // backgroundColor: '#007bff',
    backgroundColor: '#0056FB',
    // alignSelf: 'center',
    // paddingHorizontal: 50,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  searchButtonText: {
    color: '#fff',
    fontWeight: 'bold',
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
    shadowOffset: { width: 0, height: 2 },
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
    shadowOffset: { width: 0, height: 2 },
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
    color: '#666',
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

export default Home;
