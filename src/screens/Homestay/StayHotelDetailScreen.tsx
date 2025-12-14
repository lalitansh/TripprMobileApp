import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Keyboard,
  Modal,
} from 'react-native';
import RazorpayCheckout from 'react-native-razorpay';
import MapWebView from '../../components/Map/MapWebView';
import IconWithText from '../../components/Tripper/IconWithTextVertical';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Carousel from '../../components/CustomSwiper';
import { Sizes } from '../../utils/sizes';
import { Dimensions } from 'react-native';
import axiosCall from '../../network/api';
import { activeBaseURL } from '../../constants/apiConstant';
import ProgressBarView from '../../components/ProgressBarView';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeader from '../../components/CustomHeader';
import { amenityIcons, amenityLabels } from './amenityIcons';
import { Routes } from '../../navigation/routes';
import { Alert } from 'react-native';
import { Platform } from 'react-native';
import { color } from '../../constants/theme/Color';
import { BedDouble, BusIcon, PlaneIcon, TrainFront, TrainFrontIcon } from 'lucide-react-native';
import { AppConts } from '../../constants/appConstant';

const StayHotelDetailScreen = ({ navigation, route }) => {
  const [readMore, setReadMore] = useState(false);
  const [more, setMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [propertyDetail, setPropertyDetails] = useState({});
  const [roomCount, setRoomCount] = useState(0);
  const [images, setImages] = useState<string[]>([]);
  const [facilities, setFacilities] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [showLocationModal, setShowLocationModal] = useState(false);

  const params = route?.params || {};
  // console.log('ScreenName: StayHotelDetailScreen');
  const { checkIn = '', checkOut = '', guestCount = '', city: cityToShow = '', pricePerNight: pricePerNightToShow = '', imgUrl
    = [], name: nameToShow = '', numberOfDays = '', id: propertyId = 0 } = params || {};

  useEffect(() => {
    fetchData();
    if (imgUrl && Array.isArray(imgUrl)) {
      const image = (imgUrl || []).map((img) => (
        `https://bbqbcsepkrwnyqxscnom.supabase.co/storage/v1/object/public/tempstays/${img}`
      ));
      // console.log('image::', image);
      setImages(image);
    }
  }, [imgUrl]);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [res1, res2, res3] = await Promise.all([
        axiosCall.get(`${activeBaseURL}properties/details?name=${nameToShow}`),
        axiosCall.get(
          `${activeBaseURL}properties/amenities?property_id=${propertyId}`,
        ),
        axiosCall.get(
          `${activeBaseURL}properties/rooms?property_id=${propertyId}`,
        ),
      ]);
      setPropertyDetails(res1?.data?.res);
      setFacilities(res2?.data?.amenities || []);
      setRoomCount(res3?.data?.res?.count);
      // console.log({ res1 });
      // console.log({ res1: res1.data.res, res2: res2.data.res, res3: res3.data.res });

      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
    } catch (error) {
      setIsLoading(false);
      console.error('Error fetching data:', error);
    }
  };

  const { property = {}, property_images = {} } = propertyDetail || {};
  const {
    address = '',
    approvedStatus = '',
    checkIn: checkInTime = '',
    checkOut: checkOutTime = '',
    city = '',
    complementaryMeals = '',
    homeOwnerId = '',
    id = 0,
    landmark = '',
    languagesSpoken = '',
    latitude = '',
    longitude = '',
    maxGuests = 0,
    name = '',
    nearestAirport = '',
    nearestBusStation = '',
    nearestRailway = '',
    parkingCount = 0,
    parkingStatus = true,
    pinCode = 0,
    pricePerNight = 0,
    propertyDesc = '', propertyType = '',
  } = property || {};

  const properImg = `https://bbqbcsepkrwnyqxscnom.supabase.co/storage/v1/object/public/tempstays/${property_images?.imgUrl}`;

  const handleBookNow = async (type) => {

    setIsLoading(true);
    Keyboard.dismiss(); // Dismiss keyboard to avoid layout jump
    try {
      // const razorpayKey = await fetchRazorpayKey();

      const options = {
        description: `Book ${nameToShow}`,
        image: images[0] || '',
        currency: 'INR',
        key: AppConts.razoPayKey,//razorpayKey,
        amount: Math.round(pricePerNightToShow * 100),
        name: 'Trippr',
        prefill: {
          email: 'user@example.com',
          contact: '9999999999',
          name: 'John Doe',
        },
        theme: { color: '#0056FB' },
      };

      const data = await RazorpayCheckout.open(options);
      console.log(`Success: ${data.razorpay_payment_id}`);
      setIsLoading(false);
      navigation.navigate(Routes.SuccessPage, {
        paymentId: data.razorpay_payment_id,
      });
    } catch (error) {
      console.log('error:::::', error);
      const errorMessage = Platform.OS === 'ios' ? error?.description : error?.error?.description;
      Alert.alert(
        'Payment Failed',
        'Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };


  const AmenityList = () => (
    facilities.map((amenity) => {
      const IconComponent = amenityIcons[amenity as keyof typeof amenityIcons];
      const label = amenityLabels[amenity as keyof typeof amenityLabels] || amenity;
      if (!IconComponent) { return null; }

      return (
        <View key={`key-${amenity}`} style={styles.facilityItem}>
          <IconComponent color={color.primaryGreen} />
          <Text style={styles.facilityText}>{label}</Text>
        </View>
      );
    })
  );

  const LocationModal = ({visible, location, onClose}) => (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}>
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}>
        <View style={styles.modalContent}>
          <Text style={styles.modalText}>{location}</Text>
        </View>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.wrapper}>
      <ProgressBarView visible={isLoading} />
      <ScrollView style={styles.container}>
        <View style={{alignItems: 'center'}}>
          <Carousel
            data={images || []}
            renderItem={(item, index) => (
              <View key={`${item}-${index}`} style={styles.carouselItem}>
                <Image
                  key={index + 'dfjk'}
                  source={{uri: item}}
                  style={styles.mainImage}
                  resizeMode="cover"
                />
              </View>
            )}

            // onPage={({ prev, current }) => {
            //   setCurrentImgIndex(current - 1);
            // }}
          />
          <CustomHeader
            navigation={navigation}
            showBackButton={true}
            customStyles={styles.customHeader}
            iconStyle={{tintColor: 'white'}}
          />
        </View>

        {/* Title */}
        <Text style={styles.title}>{nameToShow}</Text>
        <Text style={styles.location}>📍 {cityToShow}</Text>

        {/* Gallery */}
        <View style={styles.section}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Gallery Photos</Text>
            {/* <Text style={styles.linkText}>See All</Text> */}
          </View>
          <View>
            <FlatList
              data={images}
              extraData={images}
              renderItem={({item, index}) => {
                return (
                  <View>
                    <Image
                      key={index}
                      source={{uri: item}}
                      style={styles.galleryImage}
                    />
                  </View>
                );
              }}
              keyExtractor={(item, index) => `${item}-${index}`}
              horizontal
              // style={styles.thumbnails}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        </View>

        {/* Details Icons */}
        <View style={styles.detailsRow}>
          {/* <IconWithText label="Hotels" /> */}
          <IconWithText Icon={BedDouble} label={`${roomCount} Bedrooms`} />
          <TouchableOpacity
            onPress={() => {
              setSelectedLocation(nearestRailway || 'N/A');
              setShowLocationModal(true);
            }}>
            <IconWithText
              Icon={TrainFrontIcon}
              label={'Railway Station'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setSelectedLocation(nearestBusStation || 'N/A');
              setShowLocationModal(true);
            }}>
            <IconWithText
              Icon={BusIcon}
              label={'Bus Station'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setSelectedLocation(nearestAirport || 'N/A');
              setShowLocationModal(true);
            }}>
            <IconWithText
              Icon={PlaneIcon}
              label={'Airport'}
            />
          </TouchableOpacity>
        </View>
        <LocationModal
          visible={showLocationModal}
          location={selectedLocation}
          onClose={() => setShowLocationModal(false)}
        />

        {more && (
          <>
            {/* Description */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text
                numberOfLines={readMore ? 3 : undefined}
                style={styles.description}>
                {propertyDesc}
              </Text>
              <Text
                onPress={() => setReadMore(!readMore)}
                style={styles.linkText}>
                {readMore ? 'Read more' : 'Show less'}
              </Text>
            </View>

            {/* Facilities */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Facilities</Text>
              <View style={styles.facilityWrap}>{AmenityList()}</View>
            </View>

            {/* Location Map */}
            <View style={styles.section}>
              <MapWebView latitude={latitude} longitude={longitude} />
            </View>

            {/* Reviews */}
            {/* <View style={styles.section}>
            <View style={styles.rowBetween}>
              <Text style={styles.sectionTitle}>Review ⭐ 4.8 (1,287 reviews)</Text>
              <Text style={styles.linkText}>See All</Text>
            </View>
            {reviews.map((review, idx) => (
              <View key={idx} style={styles.reviewBox}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={styles.reviewName}>{review.name}</Text>
                  <View style={{ backgroundColor: '#10b981', flexDirection: 'row', padding: 5, paddingHorizontal: 10, borderRadius: 20, alignItems: 'center' }}>
                    <FontAwesome name="star" size={15} color="#fff" style={{ marginRight: 5 }} />
                    <Text style={styles.rating}>{review.rating}</Text>
                  </View>
                </View>
                <Text style={styles.reviewDate}>{review.date}</Text>
                <Text style={styles.reviewText}>{review.text}</Text>

              </View>
            ))}
          </View> */}
          </>
        )}
        <TouchableOpacity
          style={styles.moreBtn}
          activeOpacity={0.9}
          onPress={() => setMore(!more)}>
          <Text style={styles.moreText}>{!more ? 'More' : 'Less'}</Text>
          <AntDesign
            name={more ? 'up' : 'down'}
            size={15}
            color="#10b981"
            style={{marginRight: 5}}
          />
        </TouchableOpacity>

        <View style={{height: 100}} />
      </ScrollView>

      {/* Fixed Footer */}
      <View style={styles.footer}>
        <Text style={styles.price}>
          ₹{pricePerNightToShow} <Text style={styles.night}>/ night</Text>
        </Text>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handleBookNow}
          style={styles.bookBtn}>
          <Text style={styles.bookText}>Book Now!</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  wrapper: {flex: 1, backgroundColor: 'white'},
  container: {flex: 1},
  headerImage: {width: '100%', height: 200},
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 16,
    paddingHorizontal: 16,
  },
  location: {color: 'gray', paddingHorizontal: 16, marginBottom: 10},
  section: {paddingHorizontal: 16, marginVertical: 10},
  sectionTitle: {fontWeight: 'bold', fontSize: 18, marginBottom: 10},
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  galleryRow: {flexDirection: 'row', gap: 10},
  galleryImage: {width: 100, height: 70, borderRadius: 8, marginRight: 12},
  linkText: {color: '#10b981', fontWeight: 'bold'},
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginVertical: 16,
    marginHorizontal: 16,
    gap: Dimensions.get('window').width / 11,
  },
  description: {color: '#333', lineHeight: 20},
  facilityWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
    // justifyContent: 'center',
  },
  facilityItem: {
    alignItems: 'center',
    width: '20%',
    marginBottom: 10,
    justifyContent: 'center',
  },
  facilityIcon: {marginRight: 0, color: '#10b981'},
  facilityText: {fontSize: 12, textAlign: 'center'},
  map: {width: '100%', height: 180, borderRadius: 8},
  reviewBox: {
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  reviewName: {fontWeight: 'bold', fontSize: 14},
  reviewDate: {fontSize: 12, color: 'gray', marginBottom: 6},
  reviewText: {fontSize: 14, marginBottom: 4},
  rating: {color: 'white'},
  moreBtn: {
    alignSelf: 'center',
    backgroundColor: '#e5f7ed',
    paddingHorizontal: 20,
    width: '30%',
    paddingVertical: 12,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mainImage: {
    width: '100%',
    height: Sizes._227,
    alignSelf: 'center',
  },
  carouselItem: {
    // flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: Dimensions.get('window').width,
    zIndex: 2,
  },
  moreText: {color: '#10b981', fontWeight: 'bold'},
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {fontSize: 20, fontWeight: 'bold', color: '#10b981'},
  night: {fontSize: 14, color: '#999'},
  bookBtn: {
    backgroundColor: '#10b981',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  bookText: {color: 'white', fontWeight: 'bold'},
  customHeader: {
    backgroundColor: 'transparent',
    position: 'absolute',
    top: 10,
    left: 0,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
  },
});

export default StayHotelDetailScreen;
