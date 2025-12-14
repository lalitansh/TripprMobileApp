import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button, Alert, TextInput } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Toast from 'react-native-toast-message';
import { Calendar } from 'react-native-calendars';
import CustomHeader from '../../components/CustomHeader';
import { R } from '../../constants/valueConstants';
import SearchBar from '../../components/HomeStay/SearchBar';
import { ScrollView } from 'react-native';
import { Fonts } from '../../assets/fonts';
import { activeBaseURL, url } from '../../constants/apiConstant';
import axiosCall from '../../network/api';
// import PhoneModal from '../../components/PhoneModal';
import { validatePhoneNumber } from '../../utils/helper';
import ProgressBarView from '../../components/ProgressBarView';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';


const StayHotelBookingScreen = ({ route, navigation }) => {
  const today = new Date();
  const formattedToday = today.toISOString().split('T')[0]; // "2025-06-22"
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
  const [guestCount, setGuestCount] = useState(1);
  const [markedDates, setMarkedDates] = useState({});
  const [searchText, setSearchText] = useState('');
  // const [showPhoneModal, setShowPhoneModal] = useState(false);
  // const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [suggestions, setSuggestions] = useState([]);
  const [isSuggestionsVisible, setIsSuggestionsVisible] = useState(false);

  const searchInputRef = useRef(null);
  const skipFetchRef = useRef(false);
  // const phoneInputRef = useRef<TextInput>(null);

  const fetchSuggestions = useCallback(async (input: string) => {
    if (!input) {
      setSuggestions([]);
      return;
    }

    try {
      const response = await axiosCall.get(`${activeBaseURL}${url.getCities}`);
      if (!response?.status === 200) {
        throw new Error('Failed to fetch cities');
      }
      const cities: string[] = await response.data;
      const filteredCities = cities?.filter((city: string) =>
        city.toLowerCase().includes(input.toLowerCase())
      );

      const formattedSuggestions = filteredCities.map((city: string) => city);

      setSuggestions(formattedSuggestions);
    } catch (error) {
      console.error('Error fetching cities:', error);
    }
  }, []);

  useEffect(() => {

    if (skipFetchRef.current) {
      skipFetchRef.current = false;
      return;
    }

    const debounceFetch = setTimeout(() => {
      fetchSuggestions(searchText);
    }, 300); // Debounce to limit fetching

    return () => clearTimeout(debounceFetch);
  }, [searchText, fetchSuggestions]);

  // useEffect(() => {
  //   if (showPhoneModal && phoneInputRef.current) {
  //     phoneInputRef.current.focus();
  //   }
  // }, [showPhoneModal]);

  // const handlePhoneNumberChange = text => {
  //   setPhoneNumber(text);
  // };

  // const handlePhoneModalSubmit = async () => {
  //   if (!validatePhoneNumber(phoneNumber)) {
  //     Alert.alert('Invalid phone number', 'Please enter a valid phone number.');
  //     return;
  //   }
  //   setIsLoading(true);

  //   try {
  //     const payload = {
  //       location: searchText,
  //       check_in_date: startDate,
  //       check_out_date: endDate,
  //       guest_count: guestCount,
  //       contact: phoneNumber,
  //     };

  //     const response = await axiosCall.post(
  //       activeBaseURL + url.showProperties,
  //       payload,
  //     );
  //     setShowPhoneModal(false);
  //     setTimeout(() => {
  //       setIsLoading(false);
  //       navigation.navigate('StaySearchScreen', {
  //         checkIn: startDate,
  //         checkOut: endDate,
  //         guestCount,
  //         location: searchText,
  //         navigation,
  //       });
  //     }, 1000);
  //   } catch (error) {
  //     console.error('Error calling API:', error);
  //     Toast.show({
  //       type: 'error',
  //       text1: 'Failed to submit the request. Please try again.',
  //       position: 'top',
  //     });
  //   }

  // };

  const onDayPress = (day) => {
    let dateString = day.dateString;
    if (!startDate || (startDate && endDate)) {

      const baseDate = new Date(dateString);
      const isoDate = baseDate.toISOString();
      setStartDate(isoDate);
      setEndDate(null);
      setMarkedDates({
        [dateString]: {
          startingDay: true,
          endingDay: true,
          color: 'green',
          textColor: 'white',
        },
      });
    } else if (!endDate) {
      // Prevent selecting a backward range
      if (new Date(dateString) < new Date(startDate)) {
        Toast.show({
          type: 'error',
          text1: 'End date must be after start date.',
          position: 'top',
        });
        return; // do nothing or show toast/message
      }

      const range = getDateRange(startDate, dateString);
      const rangeObject = {};

      range.forEach((d, i) => {
        if (i === 0) {
          rangeObject[d] = {
            startingDay: true,
            color: 'green',
            textColor: 'white',
          };
        } else if (i === range.length - 1) {
          rangeObject[d] = {
            endingDay: true,
            color: 'green',
            textColor: 'white',
          };
        } else {
          rangeObject[d] = {
            color: '#a3e2bd',
            textColor: 'white',
          };
        }
      });
      const baseDate = new Date(dateString);
      const isoDate = baseDate.toISOString();
      setEndDate(isoDate);
      // setEndDate(dateString);
      setMarkedDates(rangeObject);
    }
  };


  const getDateRange = (start, end) => {
    const range = [];
    let current = new Date(start);
    let last = new Date(end); // changed from const to let

    if (current > last) {
      [current, last] = [last, current]; // safe swap
    }

    while (current <= last) {
      range.push(current.toISOString().split('T')[0]);
      current.setDate(current.getDate() + 1);
    }

    return range;
  };

  const checkValidationAndProceed = async () => {
    // Define the common validation checks
    const validationErrors = [
      {
        condition: searchText === '',
        message: 'Please select location.',
      },

      { condition: !startDate, message: 'Please select a check-in date.' },
      { condition: !endDate, message: 'Please select a check-out date.' },
      // {condition: endDate < startDate, message: 'End date must be after start date.'},
    ];

    for (const { condition, message } of validationErrors) {
      if (condition) {
        Toast.show({
          type: 'error',
          text1: `${message}`,
          position: 'top',
        });
        return;
      }
    }
    // setTimeout(() => {
    //   setShowPhoneModal(true);
    // }, 100);
    try {
      setIsLoading(true);
      const userString = await AsyncStorage.getItem('USER');
      const user = userString ? JSON.parse(userString) : null;

      if (!user || !user.contact) {
        Toast.show({
          type: 'error',
          text1: 'User information not found. Please login again.',
          position: 'top',
        });
        navigation.navigate('MobileSignup');
        return;
      }

      const payload = {
        location: searchText,
        check_in_date: startDate,
        check_out_date: endDate,
        guest_count: guestCount,
        contact: user.contact, // Use stored phone number
      };

      const response = await axiosCall.post(
        activeBaseURL + url.showProperties,
        payload,
      );

      setTimeout(() => {
        setIsLoading(false);
        navigation.navigate('StaySearchScreen', {
          checkIn: startDate,
          checkOut: endDate,
          guestCount,
          location: searchText,
          navigation,
        });
      }, 1000);
    } catch (error) {
      console.error('Error calling API:', error);
      setIsLoading(false);
      Toast.show({
        type: 'error',
        text1: 'Failed to submit the request. Please try again.',
        position: 'top',
      });
    }

    // console.log({ startDate, endDate, searchText });
  };



  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title="Select Date" navigation={navigation} />
      <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
        <SearchBar ref={searchInputRef} value={searchText} onChangeText={setSearchText} />
        <ProgressBarView visible={isLoading} />
        {suggestions?.length > 0 && (
          <ScrollView
            keyboardShouldPersistTaps="handled"
            style={[styles.suggestionList, { minHeight: 80, backgroundColor: 'white', marginTop: 90 }]}>
            {suggestions.map(item => (
              <TouchableOpacity
                // key={item?.place_id}
                onPress={() => {
                  skipFetchRef.current = true;
                  searchInputRef.current?.blur();
                  setSearchText(item);
                  setSuggestions([]);
                }}
                style={styles.suggestionItem}>
                <Text style={styles.suggestionText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        <View style={{ padding: 16 }}>

          <Calendar
            minDate={new Date().toISOString().split('T')[0]}
            current={startDate}
            markingType={'period'}
            markedDates={markedDates}
            style={{ fontSize: 10 }}
            onDayPress={onDayPress}
            theme={{
              // calendarBackground: '#f0fff4',
              // selectedDayBackgroundColor: '#4ade80',
              // todayTextColor: '#22c368',
              // arrowColor: '#10b981',
              textDayFontSize: R.normal12,
              textDayStyle: {
                fontSize: R.normal12,
              },
              backgroundColor: '#ffffff',
              calendarBackground: '#f0fff4',
              textSectionTitleColor: '#b6c1cd',
              todayTextColor: '#22c368',
              dayTextColor: '#2d4150',
              textDisabledColor: '#dd99ee',
              arrowColor: '#10b981',
            }}
          />

          {/* Check-in/out */}
          <View style={styles.checkRow}>
            <View style={styles.checkBlock}>
              <Text style={[styles.label, { textAlign: 'left' }]}>Check in</Text>
              <Text style={styles.dateText}>{startDate ? new Date(startDate).toDateString().slice(4, 10) : 'Select'}</Text>
            </View>
            <FontAwesome name="arrow-right" size={20} color="#000" style={{ marginRight: 5 }} />
            <View style={{}}>
              <Text style={[styles.label, { textAlign: 'right' }]}>Check out</Text>
              <Text style={[styles.dateText, { textAlign: 'right' }]}>{endDate ? new Date(endDate).toDateString().slice(4, 10) : 'Select'}</Text>
            </View>
          </View>

          {/* Guest Selector */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Guest</Text>

          </View>
          <View style={styles.guestBox}>

            <TouchableOpacity
              style={styles.guestBtn}
              onPress={() => guestCount > 1 && setGuestCount(guestCount - 1)}
            >
              <Text style={styles.guestText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.guestCount}>{guestCount}</Text>
            <TouchableOpacity style={styles.guestBtn} onPress={() => setGuestCount(guestCount + 1)}>
              <Text style={styles.guestText}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Total */}
          {/* <Text style={styles.totalText}>Total: ₹{calculateTotal()}</Text> */}

          {/* Button */}
          <TouchableOpacity onPress={checkValidationAndProceed} activeOpacity={0.9} style={styles.continueButton}>
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        </View>


      </ScrollView>

      {/* <PhoneModal
        visible={showPhoneModal}
        onRequestClose={() => setShowPhoneModal(false)}
        text={'Kindly provide your phone number to access the Holiday Homes details.'}
        ref={phoneInputRef}
        inputValue={phoneNumber}
        onChangeText={handlePhoneNumberChange}
        onPress={handlePhoneModalSubmit}
        onPressCancel={() => setShowPhoneModal(false)}
      /> */}


    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  checkRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 20, alignItems: 'center' },
  checkBlock: {},
  label: { fontSize: 18, color: '#000', fontWeight: 'bold' },
  dateText: { fontSize: 14, marginTop: 4 },
  section: { marginTop: 12, marginBottom: 4 },
  sectionTitle: { fontWeight: 'bold', fontSize: 20, marginBottom: 10 },
  guestBox: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: 10,
    marginBottom: 20,
  },
  guestBtn: {
    backgroundColor: '#d1fae5',
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 10,
  },
  guestText: { fontSize: 25, fontWeight: 'bold' },
  guestCount: { fontSize: 20, marginHorizontal: 30 },
  totalText: { fontSize: 20, textAlign: 'center', fontWeight: 'bold', marginBottom: 20 },
  continueButton: {
    backgroundColor: '#10b981',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  continueText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  suggestionList: {
    position: 'absolute',
    top: -10, // Adjust if necessary
    width: '99%',
    backgroundColor: '#fff',
    borderRadius: 8,
    maxHeight: 500,
    zIndex: 1000,
    alignSelf: 'center',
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
});

export default StayHotelBookingScreen;
