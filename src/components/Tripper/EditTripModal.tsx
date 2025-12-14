import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from 'react-native';
import axiosCall from '../../network/api';
import { googleMapApiKey, olaApi } from '../../constants/apiConstant';
import { Fonts } from '../../assets/fonts';
import DatePicker from 'react-native-date-picker';
import Toast from 'react-native-toast-message';

interface Props {
  visible: boolean;
  formData: {
    pickUpLocation: string;
    dropLocation: string;
    startDate: any;
    startDateEnd: any;
    passenger: string;
  };
  onClose: () => void;
  onChange?: (field: string, value: string) => void;
  onSave: (data: object) => void;
}

const EditTripModal: React.FC<Props> = ({
  visible,
  formData,
  onClose,
  onChange,
  onSave,
}) => {
    const [pickUpLocation, setPickUpLocation] = useState(formData?.pickUpLocation);
    const [dropLocation, setDropLocation] = useState(formData?.dropLocation);
    const [startDate, setStartDate] = useState(formData?.startDate) as any;
    const [startDateEnd, setStartDateEnd] = useState(formData?.startDateEnd) as any;
    const [passenger, setPassenger] = useState(formData?.passenger);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showDatePickerEnd, setShowDatePickerEnd] = useState(false);
    const [pickUpSuggestions, setPickUpSuggestions] = useState([]);
    const [dropSuggestions, setDropSuggestions] = useState([]);
    const [filteredPickUpSuggestions, setFilteredPickUpSuggestions] = useState([]);
    const [filteredDropSuggestions, setFilteredDropSuggestions] = useState([]);
    // const [locationLocation, setlocationLocation] = useState('');
    // const [filteredLocationSuggestions, setFilteredLocationSuggestions] =  useState([]);
    // const [locationSuggestions, setLocationSuggestions] = useState([]);
    const [pickUpSearch, setPickUpSearch] = useState('');
    const [selectedPickUp, setSelectedPickUp] = useState(null);
    // const [selectedLocation, setSelectedLocation] = useState(null);
    const [dropSearch, setDropSearch] = useState('');
    const [selectedDrop, setSelectedDrop] = useState(null);
    // const [locationSearch, setLocationSearch] = useState('');
    // const [location, setLocation] = useState({
    //     latitude: 0,
    //     longitude: 0,
    //     latitudeDelta: 0.0922,
    //     longitudeDelta: 0.0421,
    // });
    const handleSelect = (item, isPickUp) => {
    if(isPickUp){
    setPickUpLocation(item?.label);
    setSelectedPickUp(item?.label);
    setPickUpSuggestions([]);
    setFilteredPickUpSuggestions([]);
    setPickUpSearch('');
    }else{
    setDropLocation(item.label);
    setSelectedDrop(item.label);
    setDropSuggestions([]);
    setFilteredDropSuggestions([]);
    setDropSearch('');
    }
  };

    const fetchSuggestions = async (query, isPickUp) => {
    try {
      const response = await axiosCall.get(`${olaApi.places}autocomplete?input=${query}&api_key=${googleMapApiKey}`);

      // console.log('gettingsuggession:::', response?.data);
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
        console.log('setting suggestion in drop::::');
        setDropSuggestions(suggestions);
        setFilteredDropSuggestions(suggestions);
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  };

    const handleLocationChange = (text, isPickUp) => {
      if (isPickUp) {
        setPickUpLocation(text);
        if (text.length > 2) {
          fetchSuggestions(text, true);
        } else {
          setPickUpSuggestions([]);
          setPickUpSearch('');
          setFilteredPickUpSuggestions([]);
        }
      } else {
        setDropLocation(text);
        if (text.length > 2) {
          fetchSuggestions(text, false);
        } else {
          setDropSuggestions([]);
          setDropSearch('');
          setFilteredDropSuggestions([]);
        }
      }
    };

    const handleDateChange = (selectedDate, isStart) => {
        if(isStart){
          const currentDate = selectedDate || startDate;
        setStartDate(currentDate);
        // setStartDateEnd(currentDate);
        }else{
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
        }

      };

  const ShowDatePicker = (isStart) => {
    if(isStart){
        setShowDatePicker(true);
    }else{
        setShowDatePickerEnd(true);
    }
  };

  const onCancel = () => {
    setDropLocation(formData?.dropLocation);
    setPickUpLocation(formData?.pickUpLocation);
    setStartDate(formData?.startDate);
    setStartDateEnd(formData?.startDateEnd);
    setPassenger(formData?.passenger);
    onClose();
  };

  const onSaveAfterChanges = () => {
    console.log('start::', startDate.toDateString(), startDateEnd.toDateString());
    onSave({
      dropLocation,
      pickUpLocation,
      startDate,
      startDateEnd,
      passenger,
    });
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Edit Trip Details</Text>

          <TextInput
            style={styles.input}
            placeholder="Pickup Location"
            value={pickUpLocation}
            onChangeText={text => handleLocationChange(text, true)}
          />
          {pickUpSuggestions?.length > 0 && (
            <ScrollView
            keyboardShouldPersistTaps="handled"
            style={[design.suggestionList, {flexGrow: 1, marginTop: 40}]}>
              {filteredPickUpSuggestions.map(item => (
                <TouchableOpacity
                  key={item?.place_id}
                  onPress={() => handleSelect(item, true)}
                  style={design.suggestionItem}>
                  <Text style={design.suggestionText}>{item?.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
          <TextInput
            style={styles.input}
            placeholder="Drop Location"
            value={dropLocation}
            onChangeText={text => handleLocationChange(text, false)}
          />
          {dropSuggestions?.length > 0 && (
            <ScrollView
            keyboardShouldPersistTaps="handled"
            style={[design.suggestionList, { minHeight: 200, backgroundColor: 'white', marginTop: 90}]}>
              {filteredDropSuggestions.map(item => (
                <TouchableOpacity
                  key={item?.place_id}
                  onPress={() => handleSelect(item, false)}
                  style={design.suggestionItem}>
                  <Text style={design.suggestionText}>{item?.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
          <TouchableOpacity
          onPress={()=> ShowDatePicker(true)}>
          <TextInput
            style={styles.input}
            placeholder="Start Date"
            editable={false}
            value={startDate ? startDate.toDateString() : ''}
            onChangeText={text => onChange('startDate', text)}
          />
          </TouchableOpacity>
          <TouchableOpacity
          onPress={()=> ShowDatePicker(false)}>
          <TextInput
            style={styles.input}
            placeholder="End Date"
            editable={false}
            value={startDateEnd ? startDateEnd.toDateString() : ''}
          />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Passenger"
            value={passenger}
            onChangeText={number => setPassenger(number)}
          />

          <View style={styles.modalButtons}>
            <TouchableOpacity onPress={onCancel}>
              <Text style={styles.cancelButton}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onSaveAfterChanges}>
              <Text style={styles.saveButton}>Save</Text>
            </TouchableOpacity>
          </View>


          {showDatePicker && (
                      <DatePicker
                        modal
                        open={showDatePicker}
                        date={startDate}
                        mode="date"
                        minimumDate={new Date()}
                        onConfirm={(date) => {
                          handleDateChange(date, true);
                          setShowDatePicker(false);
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
                          handleDateChange(date, false);
                          setShowDatePickerEnd(false);
                        }}
                        onCancel={() => setShowDatePickerEnd(false)}
                      />
                    )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: 'Urbanist-Bold',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    fontFamily: 'Urbanist-Regular',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  cancelButton: {
    color: 'red',
    fontSize: 16,
    fontFamily: 'Urbanist-SemiBold',
  },
  saveButton: {
    color: 'green',
    fontSize: 16,
    fontFamily: 'Urbanist-SemiBold',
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
    shadowOffset: {width: 0, height: 2},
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
    position: 'absolute',
    top: 60, // Adjust if necessary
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
  guestsIcon:{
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

export default EditTripModal;
