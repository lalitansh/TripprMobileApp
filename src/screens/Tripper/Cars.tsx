import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CarCard from '../../components/Tripper/CarCard';
import { Sizes } from '../../utils/sizes';
import { Icons } from '../../assets/icons';
import { Fonts } from '../../assets/fonts';
import { Colors } from '../../utils/colors';
import { Images } from '../../assets/images';
import CustomHeader from '../../components/CustomHeader';
import FilterModal from '../../components/Tripper/FilterModal';
import { activeBaseURL } from '../../constants/apiConstant';
import EditTripModal from '../../components/Tripper/EditTripModal';
import ProgressBarView from '../../components/ProgressBarView';
import { convertMetersToKm, fetchDirections } from '../../utils/helper';
import { SafeAreaView } from 'react-native-safe-area-context';

const Cars = ({ route }) => {
  let {
    passenger: passengerParams = 0,
    pickUpLocation: pickUpLocationParams,
    dropLocation: dropLocationParams,
    startDate: startDateParams,
    navigation,
    startDateEnd: startDateEndParams,
    type: rideType,
    selectedTime,
    distanceInMeters,
    dropItem,
  } = route?.params || {};
  const [vehicles, setVehicles] = useState([]); // filtered data
  const [allVehicles, setAllVehicles] = useState([]); // original data
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [activeFilters, setActiveFilters] = useState(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAirPortRide, setIsAirPortRide] = useState(false);
  const [originalData, setOriginalData] = useState({
    pickUpLocation: pickUpLocationParams as string,
    dropLocation: dropLocationParams as string,
    startDate: startDateParams as any,
    startDateEnd: startDateEndParams as any,
    passenger: passengerParams as number,
  });

  const [airportLatLong, setAirportLatLong] = useState({
    latitude: 13.199379,
    longitude: 77.710136,
  });

  const handleSaveEdit = (data: object) => {
    const { pickUpLocation, dropLocation, startDate, startDateEnd, passenger } = data || {};
    setOriginalData({
      pickUpLocation,
      dropLocation,
      startDate,
      startDateEnd,
      passenger,
    });

    // fetchVehicles();

    // TODO: Trigger refetch or navigation with updated values
    setIsEditModalVisible(false);
  };

  let { pickUpLocation, dropLocation, startDate, startDateEnd, passenger } = originalData || {};


  const calculateDaysBetween = (startDate: any, endDate: any) => {
    const start = new Date(startDate) as any;
    const end = new Date(endDate) as any;
    const diffInDays = Math.round((end - start) / (1000 * 60 * 60 * 24));

    return diffInDays + 1;
  };

  useEffect(() => {
    fetchVehicles();
  }, [originalData]);

  const fetchVehicles = async () => {
    let { passenger, pickUpLocation, dropLocation, startDate, startDateEnd } = originalData || {};
    setIsLoading(true);
    let distanceInKM = convertMetersToKm(distanceInMeters);
    try {
      let count = passenger;
      if (passenger > 0 && passenger <= 4) {
        count = 4;
      } else if (passenger > 4 && passenger <= 7) {
        count = 7;
      } else if (passenger > 7 && passenger <= 12) {
        count = 12;
      } else if (passenger > 12 && passenger <= 18) {
        count = 18;
      } else if (passenger > 18 && passenger <= 27) {
        count = 27;
      } else if (passenger > 27 && passenger <= 40) {
        count = 40;
      } else if (passenger > 40 && passenger <= 45) {
        count = 45;
      } else if (passenger > 45 && passenger <= 49) {
        count = 49;
      }
      setIsAirPortRide(rideType === 'Airport Cabs');
      let url = `${activeBaseURL}vehicles?seaters=${count}&numberOfDays=${calculateDaysBetween(
        startDate,
        startDateEnd,
      )}&pickup=${pickUpLocation}&drop=${dropLocation}&startDate=${startDate}&endDate=${startDateEnd}&searchType=regular`;

      if (rideType === 'Airport Cabs') {
        const { lat = 0, lng = 0 } = dropItem?.location || {};

        let responseDirection = await fetchDirections({
          airportLat: airportLatLong.latitude,
          airportLong: airportLatLong.longitude, dropLat: lat, dropLong: lng,
        });

        if (responseDirection?.status === 200) {
        } else {
          setVehicles([]);
          setAllVehicles([]);
          console.error('Failed to fetch vehicles');
          return;
        }

        let { readable_distance = '0', readable_duration = '' } = responseDirection?.data?.routes[0]?.legs[0];

        readable_distance = Math.abs(parseInt(readable_distance, 10));


        url = `${activeBaseURL}vehicles/airport?seaters=${count}&pickup=${pickUpLocation}&drop=${dropLocation}&startDate=${startDate}&time=${selectedTime}&distance=${readable_distance}&duration=${readable_duration}`;
      }

      const response = await fetch(
        url
      );
      console.log('config::', url);
      const data = await response.json();
      console.log('data:::', JSON.stringify(data));
      if (data.success) {
        setVehicles(data.res);
        setAllVehicles(data.res); // store unfiltered copy
      } else {
        setVehicles([]);
        setAllVehicles([]);
        console.error('Failed to fetch vehicles');
      }
      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
    } catch (error) {
      setIsLoading(false);
      console.error('Error fetching data:', error);
    }
  };

  // Handles filtering the vehicles based on search input
  const handleSearch = (query: string) => {
    if (query.trim() === '') {
      setVehicles(allVehicles); // reset to full list
      return;
    }
    const lowerQuery = query.toLowerCase();

    // Filter by model, brand or any field you expect to search
    const filtered = allVehicles.filter(car =>
      car?.make?.toLowerCase().includes(lowerQuery) ||
      car?.model?.toLowerCase().includes(lowerQuery) ||
      car?.maxCapacity?.toString().includes(lowerQuery) ||
      car?.acPricePerKm?.toString().includes(lowerQuery) ||
      car?.nonAcPricePerKm?.toString().includes(lowerQuery) ||
      car.carType?.toLowerCase().includes(lowerQuery)
    );

    setVehicles(filtered);
  };

  // Handle applying filters
  const applyFilters = (filters) => {
    if (!filters) {
      setVehicles(allVehicles);
      return;
    }

    setActiveFilters(filters);

    // Example filter logic (adapt to your actual vehicle data structure)
    let filteredVehicles = [...allVehicles];

    // Filter by price range if applicable
    if (filters.priceRange > 0) {
      filteredVehicles = filteredVehicles.filter(car => {
        // Assuming we filter by AC price per km for simplicity
        // Adjust this based on your actual pricing model
        if (filters.priceType['Price/night']) {
          return car.acPricePerKm <= filters.priceRange;
        }
        return true;
      });
    }
    // Additional filter logic can be added here based on your vehicle data
    // For example, filtering by amenities, etc.
    setVehicles(filteredVehicles);
  };


  const formattedDate = startDate ? new Date(startDate).toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }) : '09 Jan, 10:00 a.m';

  const dayOfWeek = startDate ? new Date(startDate).toLocaleDateString('en-US', {
    weekday: 'long',
  }) : 'Tuesday';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <ProgressBarView visible={isLoading} />
      <CustomHeader title="Cars" navigation={navigation} onFilter={() => setShowFilterModal(true)} />
      <View style={styles.iconRow}>
        <View style={styles.infoRow}>
          <View style={styles.locationCard}>
            <Text style={styles.label}>Pick Up Location</Text>
            <Text style={styles.city}>{pickUpLocation}</Text>
            <View style={styles.timeRow}>
              {/* <Text style={styles.date}>09 jan , 10:00 a.m</Text> */}
              <Text style={styles.date}>{formattedDate}</Text>
              {/* <Text style={styles.day}>(Tuesday)</Text> */}
              <Text style={styles.day}>({dayOfWeek})</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => setIsEditModalVisible(true)}>
            <Image
              source={Icons.editPencil}
              resizeMode="contain"
              style={styles.editIcon}
            />
          </TouchableOpacity>
        </View>

        {/* <TouchableOpacity onPress={() => setShowFilterModal(true)}>
          <View style={styles.filterWrapper}>
            <Image source={Icons.filter} style={styles.filterIcon} />
          </View>
        </TouchableOpacity> */}
      </View>
      <ScrollView>
        {vehicles.length > 0 ? (
          vehicles.map(car => (
            <CarCard key={car?.id} car={car} isAirPortRide={isAirPortRide} navigation={navigation} />
          ))
        ) : (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '50%',
            }}>
            <Image
              source={Images.EMPTY}
              resizeMode="contain"
              style={{ height: 200, width: 200 }}
            />
            <Text
              style={{
                fontFamily: Fonts.ManropeSemiBold,
                fontSize: Sizes._16,
                color: Colors.Grey,
              }}>
              No Search Found
            </Text>
          </View>
        )}
      </ScrollView>

      <FilterModal
        visible={showFilterModal}
        onClose={() => setShowFilterModal(false)}
        onApply={applyFilters}
      />

      <EditTripModal
        visible={isEditModalVisible}
        formData={originalData}
        onClose={() => setIsEditModalVisible(false)}
        onSave={handleSaveEdit}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E3EAF6',
    borderRadius: 16,
    paddingHorizontal: 16,
    width: '100%',
  },
  locationCard: {
    flex: 1,
    paddingVertical: 5,
    // paddingRight:, // space before pencil
  },

  label: {
    fontSize: 11,
    color: '#9E9E9E',
    fontFamily: 'Urbanist-Regular',
    // marginBottom: 4,
  },

  city: {
    fontSize: 12,
    fontFamily: 'Urbanist-SemiBold',
    color: '#000000',
    // marginBottom: 2,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    flexShrink: 1,
    maxWidth: '100%', // prevent overflow
  },
  date: {
    fontSize: 14,
    fontFamily: 'Urbanist-Bold',
    color: '#000000',
  },

  day: {
    fontSize: 14,
    fontFamily: 'Urbanist-Regular',
    color: Colors.Black,
    marginLeft: 4,
  },

  editIcon: {
    height: 28,
    width: 28,
    // marginLeft: 6,
  },

  iconRow: {
    marginTop: 16,
    paddingHorizontal: 16,
  },

  filterIcon: {
    height: 55,
    width: 55,
    borderRadius: 12,
    resizeMode: 'contain',
  },
  filterWrapper: {
    height: 55,
    width: 55,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Cars;
