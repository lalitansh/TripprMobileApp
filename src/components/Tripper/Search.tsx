import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, FlatList, ScrollView, Platform, Modal, Alert } from 'react-native';
import axios from 'axios';
import { Images } from '../../assets/images';
import PassengerSelector from './PassengerSelector'; // Adjust the path as needed
import { Routes } from '../../navigation/routes';
import { Fonts } from '../../assets/fonts';
import DateTimePicker from '@react-native-community/datetimepicker';
import { activeBaseURL, googleMapApiKey, url } from '../constants/apiConstant';
import axiosCall from '../../network/api';
import { olaApi } from '../../constants/apiConstant';

const Search = ({ selectedOption, navigation, selectedTab, travelDirection, paramsData }) => {
  // navigation={navigation} selectedOption={selectedOption} selectedTab={selectedTab}
  // const { selectedOption, selectedTab, navigation } = route?.params
  console.log('On Search Page : - ', selectedOption, selectedTab, travelDirection);
  console.log('here came:::');
  const [pickUpLocation, setPickUpLocation] = useState('');
  const [locationLocation, setlocationLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [pickUpSuggestions, setPickUpSuggestions] = useState([]);
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [dropSuggestions, setDropSuggestions] = useState([]);
  const [filteredPickUpSuggestions, setFilteredPickUpSuggestions] = useState([]);
  const [filteredLocationSuggestions, setFilteredLocationSuggestions] = useState([]);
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
  const [showTimeModal, setShowTimeModal] = useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false); // New state for phone modal
  const [phoneNumber, setPhoneNumber] = useState('');

  const fetchSuggestions = async (query, isPickUp) => {
    try {
      const response = await axiosCall.get(`${olaApi.places}autocomplete?input=${query}&api_key=${googleMapApiKey}`);
      console.log('getting ', response?.data);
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

  const fetchSuggestionsLocation = async (query) => {
    try {
      const response = await axiosCall.get(`${olaApi.places}autocomplete?input=${query}&api_key=${googleMapApiKey}`);
      console.log('getting ', response?.data);
      const suggestions = response.data?.predictions?.map(prediction => ({
        label: prediction.structured_formatting.main_text,
        value: prediction.description,
        place_id: prediction.place_id,
        location: prediction.geometry.location,
      }));
      console.log('suggestion::', suggestions);
      setLocationSuggestions(suggestions);
      setFilteredLocationSuggestions(suggestions);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  };

  const handlePickUpChange = (text) => {
    setPickUpLocation(text);
    if (text.length > 2) {
      fetchSuggestions(text, true);
    } else {
      setPickUpSuggestions([]);
      setPickUpSearch('');
      setFilteredPickUpSuggestions([]);
    }
  };

  const handleLocationChange = (text) => {
    setlocationLocation(text);
    if (text.length > 2) {
      fetchSuggestionsLocation(text);
    } else {
      setLocationSuggestions([]);
      setLocationSearch('');
      setFilteredLocationSuggestions([]);
    }
  };

  const handleDropChange = (text) => {
    setDropLocation(text);
    if (text.length > 2) {
      fetchSuggestions(text, false);
    } else {
      setDropSuggestions([]);
      setDropSearch('');
      setFilteredDropSuggestions([]);
    }
  };

  const handleSelectPickUp = (item) => {
    setPickUpLocation(item?.label);
    setSelectedPickUp(item?.label);
    setPickUpSuggestions([]);
    setFilteredPickUpSuggestions([]);
    setPickUpSearch('');
  };
  const handleSelectLocation = (item) => {
    setlocationLocation(item?.label);
    setSelectedLocation(item?.label);
    setLocationSuggestions([]);
    setFilteredLocationSuggestions([]);
    setLocationSearch('');
  };

  const handleSelectDrop = (item) => {
    setDropLocation(item.label);
    setSelectedDrop(item.label);
    setDropSuggestions([]);
    setFilteredDropSuggestions([]);
    setDropSearch('');
  };

  const handlePickUpSearch = (text) => {
    setPickUpSearch(text);
    const filtered = pickUpSuggestions.filter(item => item.label.toLowerCase().includes(text.toLowerCase()));
    setFilteredPickUpSuggestions(filtered);
  };
  const handleLocationSearch = (text) => {
    setLocationSearch(text);
    const filtered = pickUpSuggestions.filter(item => item.label.toLowerCase().includes(text.toLowerCase()));
    setFilteredPickUpSuggestions(filtered);
  };

  const handleDropSearch = (text) => {
    setDropSearch(text);
    const filtered = dropSuggestions.filter(item => item.label.toLowerCase().includes(text.toLowerCase()));
    setFilteredDropSuggestions(filtered);
  };

  const showDateTimePicker = () => {
    setShowDatePicker(true);
  };

  const navigate = () => {
    // Check if any of the required fields are missing
    if (!selectedPickUp || !selectedDrop || !startDate || !selectedTime || (adults + children + pets <= 0)) {
      // You can use an alert or some other method to notify the user
      Alert.alert('Please fill in all fields');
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

  const addPhone = () => {

    if (selectedTab !== 'HomeStays') {
      if (!selectedPickUp || !selectedDrop || !startDate || !selectedTime || (adults + children + pets <= 0)) {
        // You can use an alert or some other method to notify the user
        Alert.alert('Please fill in all fields');
        return; // Exit the function early if validation fails
      } else {
        setShowPhoneModal(true);
      }
    } else {
      setShowPhoneModal(true);
    }


  };
  // Time picker related functions
  const generateTimeIntervals = () => {
    const intervals = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let min = 0; min < 60; min += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
        intervals.push(time);
      }
    }
    return intervals;
  };

  const timeIntervals = generateTimeIntervals();

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    setShowTimeModal(false);
  };

  const showTimePicker = () => {
    setShowTimeModal(true);
  };

  const handleDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || startDate;
    setShowDatePicker(false);
    setStartDate(currentDate);
  };
  const handlePhoneNumberChange = (text) => {
    setPhoneNumber(text);
  };

  const validatePhoneNumber = (number) => {
    // Simple validation for Indian phone numbers
    const phoneRegex = /^[+]?[91]?[6-9]\d{9}$/;
    return phoneRegex.test(number);
  };

  const handlePhoneModalSubmit = async () => {
    if (!validatePhoneNumber(phoneNumber)) {
      Alert.alert('Invalid phone number', 'Please enter a valid phone number.');
      return;
    }


    // Prepare data for the API call
    const payload = {
      pickup: pickUpLocation,
      drop: dropLocation,
      start_date: startDate.toISOString(),
      end_date: new Date(startDate.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString(), // Example end date (4 days later)
      start_time: selectedTime,
      end_time: '04:00', // Example end time
      passenger_count: adults + children + pets,
      contact: phoneNumber,
    };

    if (selectedTab !== 'HomeStays') {
      try {
        const response = await axiosCall.post( activeBaseURL + url.showVehicles, payload);

        // Navigate after successful API call
        navigation.navigate(Routes.Cars, {
          passenger: adults + children + pets,
          pickUpLocation: selectedPickUp,
          dropLocation: selectedDrop,
          startDate,
          selectedTime,
          navigation,
        });
      } catch (error) {
        console.error('Error calling API:', error);
        Alert.alert('Error', 'Failed to submit the request. Please try again.');
      }
    } else {
      // try {
      //   const response = await axiosCall.post('https://www.trippr.co.in/api/vehicles/leads', payload);
      //   console.log('API response:', response.data);

      //   // Navigate after successful API call
      //   console.log("pyalok", payload)
      //   navigation.navigate(Routes.Cars, {
      //     passenger: adults + children + pets,
      //     pickUpLocation: selectedPickUp,
      //     dropLocation: selectedDrop,
      //     startDate,
      //     selectedTime,
      //     navigation,
      //   });
      // } catch (error) {
      //   console.error('Error calling API:', error);
      //   Alert.alert('Error', 'Failed to submit the request. Please try again.');
      // }
      navigation.navigate(Routes.HomeStays, {
        passenger: 7,
        pickUpLocation: selectedPickUp,
        dropLocation: selectedDrop,
        startDate,
        selectedTime,
        navigation,
      });
    }

  };
  return (
    <ScrollView style={styles.container}>
      <View style={styles.locationPicker}>
        {selectedTab !== 'HomeStays' && (
          <>
            <View style={styles.locationItem}>
              <Image source={Images.CAR} resizeMode="contain" style={styles.locationIcon} />
              <TextInput
                style={styles.locationInput}
                placeholder="Pick Up Location"
                value={pickUpLocation}
                onChangeText={handlePickUpChange}
                onFocus={() => handlePickUpSearch(pickUpSearch)} // Add onFocus to trigger search
              />
            </View>
            {pickUpSuggestions?.length > 0 && (
              <ScrollView style={styles.suggestionList}>
              {filteredPickUpSuggestions.map((item) => (
                <TouchableOpacity
                  key={item?.place_id}
                  onPress={() => handleSelectPickUp(item)}
                  style={styles.suggestionItem}
                >
                  <Text style={styles.suggestionText}>{item?.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            )}
          </>
        )}



        {selectedTab === 'HomeStays' && (
          <View style={styles.locationItem}>
            <TextInput
              style={styles.locationInput}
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
            keyExtractor={(item) => item?.id}
            renderItem={({ item }) => (
              <View>
                <TouchableOpacity onPress={() => handleSelectLocation(item)} style={styles.suggestionItem}>
                  <Text style={styles.suggestionText}>{item?.label}</Text>
                </TouchableOpacity>
              </View>
            )}
            style={styles.suggestionList}
          />
        )}


        {selectedTab !== 'HomeStays' && <View style={styles.locationItem}>
          <Image source={Images.CAR} resizeMode="contain" style={styles.locationIcon} />
          <TextInput
            style={styles.locationInput}
            placeholder="Drop Location"
            value={dropLocation}
            onChangeText={handleDropChange}
            onFocus={() => handleDropSearch(dropSearch)} // Add onFocus to trigger search
          />
        </View>}

        {dropSuggestions?.length > 0 && (
          <FlatList
            data={filteredDropSuggestions}
            keyExtractor={(item) => item.place_id}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => handleSelectDrop(item)} style={styles.suggestionItem}>
                <Text style={styles.suggestionText}>{item.label}</Text>
              </TouchableOpacity>
            )}
            style={styles.suggestionList}
          />
        )}
      </View>

      <View style={styles.inputGroup}>
        {/* <View style={styles.icon}>
          <Image source={Images.CAR} resizeMode='contain' style={styles.iconImage} />
        </View> */}
        <View style={styles.inputGroup}>

          <TouchableOpacity style={styles.datePicker} onPress={() => setShowDatePicker(true)}>
            <Text style={styles.dateText}>
              {startDate || 'Start Date'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.timePicker} onPress={showTimePicker}>
            <Text style={styles.dateText}>
              {selectedTime || 'Start Time'}
            </Text>
          </TouchableOpacity>
        </View>

      </View>

      <View style={styles.inputGroup}>

        <View style={styles.inputGroup}>

          <TouchableOpacity style={styles.datePicker} onPress={() => setShowDatePicker(true)}>
            <Text style={styles.dateText}>
              {startDate || 'End Date'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.timePicker} onPress={showTimePicker}>
            <Text style={styles.dateText}>
              {selectedTime || 'End Time'}
            </Text>
          </TouchableOpacity>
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

      <Modal
        transparent={true}
        visible={showTimeModal}
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <FlatList
              data={timeIntervals}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.timeItem} onPress={() => handleTimeSelect(item)}>
                  <Text style={styles.timeText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity style={styles.closeButton} onPress={() => setShowTimeModal(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      {/* Phone Number Modal */}
      <Modal
        transparent={true}
        visible={showPhoneModal}
        onRequestClose={() => setShowPhoneModal(false)}
      >
        <View style={styles.modalContainer1}>
          <View style={styles.modalContent1}>
            <Text style={styles.modalTitle}>Kindly provide your phone number to access the car details.</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Phone Number"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={handlePhoneNumberChange}
            />
            <TouchableOpacity
              style={styles.modalButton}
              onPress={handlePhoneModalSubmit}
            >
              <Text style={styles.modalButtonText}>Submit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setShowPhoneModal(false)}
            >
              <Text style={styles.modalButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <PassengerSelector
        adults={adults}
        setAdults={setAdults}
        children={children}
        setChildren={setChildren}
        pets={pets}
        setPets={setPets}
        selectedTab={selectedTab}
      />

      <TouchableOpacity style={styles.searchButton} onPress={addPhone}>
        <Text style={styles.searchButtonText}>Search</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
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
    padding: 10,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  locationIcon: {
    marginRight: 10,
    width: 40,
    height: 40,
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

export default Search;
