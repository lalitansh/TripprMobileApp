import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
  Platform,
  Dimensions,
  Keyboard,
} from 'react-native';
import {Images} from '../../assets/images';
import { Sizes } from '../../utils/sizes';
import {Fonts} from '../../assets/fonts';
import {Icons} from '../../assets/icons';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import {Routes} from '../../navigation/routes';
import RazorpayCheckout from 'react-native-razorpay';
import Carousel, {Pagination, PaginationLight} from '../../components/CustomSwiper';
import CustomHeader from '../../components/CustomHeader';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppConts } from '../../constants/appConstant';

const CarDetails = ({route, navigation}) => {
  const {car = {}, isAC : initialAC = false, isAirPortRide = false} = route?.params || {};
  const [isAC, setIsAC] = useState(initialAC);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [images, setImages] = useState([]);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showReadMore, setShowReadMore] = useState(false);
  const {acInstantBookingPrice = 0, nonAcInstantBookingPrice = 0 } = car || {};
  const carouselRef = useRef(null);

  useEffect(() => {
    // console.log("Car Image URL:", car?.imgUrl);
    const imageUrl = `https://www.trippr.co.in/_next/image?url=https%3A%2F%2Fbbqbcsepkrwnyqxscnom.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Ftempvehicles%2F${encodeURIComponent(
      car.imgUrl,
    )}&w=640&q=100`;

    // console.log("Formatted Image URL:", imageUrl);
    setSelectedImage(imageUrl);

    const imageArray = (car?.images || []).map((img) => (
      `https://bbqbcsepkrwnyqxscnom.supabase.co/storage/v1/object/public/tempvehicles/${img}?w=640&q=100`
    ));

    if (imageArray.length === 0) {imageArray.push(imageUrl);}
    setImages(imageArray);
  },  [car?.imgUrl, car?.images]);

  // let thumbnails = [imageUrl];

  const handleRentNow = async (type) => {
    let amount = isAC ? car?.acTotal : car?.nonAcTotal;
    if(type === 'book'){
        amount = isAC ? car?.acInstantBookingPrice : car?.nonAcInstantBookingPrice;
    }
    setIsLoading(true);
    Keyboard.dismiss(); // Dismiss keyboard to avoid layout jump
    try {
      // const razorpayKey = await fetchRazorpayKey();

      const options = {
        description: `Rent ${car.make} ${car.model}`,
        image: selectedImage,
        currency: 'INR',
        key: AppConts.razoPayKey, //razorpayKey,
        amount: Math.round(amount * 100),
        name: 'Trippr',
        prefill: {
          email: 'user@example.com',
          contact: '9999999999',
          name: 'John Doe',
        },
        theme: {color: '#0056FB'},
      };

      const data = await RazorpayCheckout.open(options);
      console.log(`Success: ${data.razorpay_payment_id}`);
      setIsLoading(false);
      navigation.navigate(Routes.SuccessPage, {
        paymentId: data.razorpay_payment_id,
      });
    } catch (error) {
      console.log('error:::::', error);
      const errorMessage = Platform.OS === 'ios' ? error.description : error.error?.description;
        // console.error(`Error: ${error.code} | ${errorMessage}`);
      Alert.alert(
        'Payment Failed',
        'Please try again.'
        // 'There was an error processing your payment. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleTextLayout = (e) => {
    if (e.nativeEvent.lines.length > 2) {
      setShowReadMore(true);
    }
  };

  const renderThumbnail = ({item, index}) => {

    // const thumbnailUrl = `https://bbqbcsepkrwnyqxscnom.supabase.co/storage/v1/object/public/tempvehicles/${item}?w=640&q=100`;
    // https://bbqbcsepkrwnyqxscnom.supabase.co/storage/v1/object/public/tempvehicles/0.5718997063816704-Hero?w=640&q=100

    return(
      <TouchableOpacity
        key={`${item}-${index}`}
        onPress={() => {
          setCurrentImgIndex(index);
          carouselRef.current?.scrollToPage(index);
        }}
      >
        <Image
          source={{uri: item}}
          style={[styles.thumbnail, index === currentImgIndex && styles.selected]}
          resizeMode="cover"
        />
      </TouchableOpacity>
    );
  };

  const fetchRazorpayKey = async () => {
    console.log('calling this payment :::::');
    try {
      const response = await fetch('YOUR_API_ENDPOINT_FOR_RAZORPAY_KEY');
      const data = await response.json();
      return data.key;
    } catch (error) {
      console.error('Error fetching Razorpay key:', error);
      throw new Error('Unable to initialize payment. Please try again later.');
    }
  };

  return (
    <>
    <SafeAreaView style={styles.main}>
    <CustomHeader title={'Car Details'} navigation={navigation}/>
    <ScrollView keyboardShouldPersistTaps="handled" style={styles.container}>
        <View style={styles.imageSlider}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Carousel
              ref={carouselRef}
              data={images || []}
              renderItem={(item, index) => (
                <View key={`${item}-${index}`} style={styles.carouselItem}>
                  <Image
                    key={index + 'dfjk'}
                    source={{ uri: item }}
                    style={styles.mainImage}
                    resizeMode="cover"
                  />
              </View>
              )}
              onPage={({ prev, current }) => {
                setCurrentImgIndex(current - 1);
              }}
            />
          </View>
          <FlatList
            data={images}
            extraData={images}
            renderItem={renderThumbnail}
            keyExtractor={(item, index) => `${item}-${index}`}
            horizontal
            style={styles.thumbnails}
            showsHorizontalScrollIndicator={false}
          />
        </View>

        <View style={styles.details}>
          <Text style={styles.title}>
            {car?.make} {car?.model}
          </Text>

          {/* Ratings and Reviews Count */}
          {/* <View style={styles.rating}>
            <Text style={styles.stars}>★★★★☆</Text>
            <Text style={styles.review}>440+ Reviewer</Text>
          </View> */}

          <View style={styles.descriptionView}>
            <Text onTextLayout={handleTextLayout} numberOfLines={expanded ? null : 2} style={styles.description}>
              {car?.description}
            </Text>

            {showReadMore && (
              <TouchableOpacity onPress={() => setExpanded(!expanded)}>
                <Text style={styles.readmore}>
                  {expanded ? 'Read Less' : 'Read More'}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.info}>
            <View style={styles.infoItem}>
              <Text style={styles.label}>Type:</Text>
              <Text style={styles.value}>{car.carType}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.label}>Capacity:</Text>
              <Text style={styles.value}>{car.maxCapacity} Passengers</Text>
            </View>
            {/* <View style={styles.infoItem}>
              <Text style={styles.label}>AC:</Text>
              <Text style={styles.value}>{isAC ? 'Yes' : 'No'}</Text>
            </View> */}
            {!isAirPortRide && <TouchableOpacity onPress={() => setIsAC(prev => !prev)}>
              <View style={styles.infoItem}>
                <Text style={styles.label}>AC:</Text>
                <Text style={[styles.value, {textDecorationLine: 'underline'}]}>{isAC ? 'Yes' : 'No'}</Text>
              </View>
            </TouchableOpacity>}
          </View>

          {/* Features with car */}
          {/* <View style={styles.features}>
            <Text style={styles.featureItem}>✔ Music system is present in the vehicle</Text>
            <Text style={styles.featureItem}>✔ Travelling with a Pet</Text>
          </View> */}

          <Text style={styles.note}>
            Driver’s details will be shared after completion of the booking.
          </Text>

          <View style={styles.price}>
            {!isAirPortRide ? <Text style={styles.amount}>
              ₹{isAC ? car?.acTotal : car?.nonAcTotal}
            </Text> :
            <Text style={styles.amount}>
              ₹{car?.price}
            </Text>
            }
            <TouchableOpacity
              style={[styles.rentButton, isLoading && styles.disabledButton]}
              onPress={handleRentNow}
              disabled={isLoading}>
              <Text style={styles.rentButtonText}>
                {isLoading ? 'Processing...' : 'Rent Now'}
              </Text>
            </TouchableOpacity>
          </View>

          {!isAirPortRide && <View style={styles.price}>
            <Text style={styles.amount}>
              ₹{isAC ? car?.acInstantBookingPrice : car?.nonAcInstantBookingPrice}
            </Text>
            <TouchableOpacity
              style={[styles.rentButton, isLoading && {opacity: 0.6}, {marginTop:12, backgroundColor: 'white', borderColor: '#0056FB', borderWidth: 0.5}]}
              onPress={() =>  handleRentNow('book')}
              disabled={isLoading}>
              <Text style={[styles.rentButtonText, {color: '#0056FB'}]}>
                {isLoading ? 'Processing...' : 'Book Now'}
              </Text>
            </TouchableOpacity>
          </View>}
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Features</Text>
          <View style={styles.exclusionItem}>
            <Text style={styles.exclusionText}>&nbsp;
              ✔ &nbsp;Music system is present in the vehicle
            </Text>
          </View>
          <View style={styles.exclusionItem}>
            <Text style={styles.exclusionText}>&nbsp;
              ✔ &nbsp;Travelling with a Pet</Text>
          </View>
          <View style={styles.exclusionItem}>
            <Text style={styles.exclusionText}>&nbsp;
              ✔ &nbsp;24/7 road assistance
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Exclusions</Text>
          <View style={styles.exclusionItem}>
            <Image
              source={Icons?.warning}
              style={styles.icon}
              resizeMode="contain"
            />
            <Text style={styles.exclusionText}>
              Interstate taxes not included
            </Text>
          </View>
          <View style={styles.exclusionItem}>
            <Image
              source={Icons?.warning}
              style={styles.icon}
              resizeMode="contain"
            />
            <Text style={styles.exclusionText}>Toll charges not included</Text>
          </View>
        </View>

        <View style={styles.section}>
        <View style={styles.safetyItemView}>
          <Image
                source={Icons?.safety}
                style={styles.SafetyIcon}
                resizeMode="contain"
              />
            <Text style={styles.heading}>Safety</Text>
        </View>
          {/* <Text style={[styles.safetyText]}>Your Safety is our top priority</Text> */}
          <View style={styles.safetyItem}>
            <Image
              source={Icons?.driverWithMask}
              resizeMode="contain"
              style={styles.icon}
            />
            <Text style={styles.safetyText}>Drivers with Masks</Text>
          </View>
          <View style={styles.safetyItem}>
            <Image
              source={Icons?.driverWithAarogyaApp}
              resizeMode="contain"
              style={styles.icon}
            />
            <Text style={styles.safetyText}>Drivers with Aarogya Setu App</Text>
          </View>
          <View style={styles.safetyItem}>
            <Image
              source={Icons?.handSanitizer}
              resizeMode="contain"
              style={styles.icon}
            />
            <Text style={styles.safetyText}>Hand Sanitizers</Text>
          </View>
          <View style={styles.safetyItem}>
            <Image
              source={Icons?.sanitizedVehicle}
              resizeMode="contain"
              style={styles.icon}
            />
            <Text style={styles.safetyText}>Sanitized Vehicles</Text>
          </View>
        </View>

        {/* <View style={styles.section}>
          <View style={styles.reviewCountContainer}>
            <Text style={styles.heading}>Reviews</Text>
            <Text style={styles.reviewCount}>13</Text>
          </View>
          <View style={styles.reviewItem}>
            <View style={styles.reviewContent}>
              <View style={styles.reviewHeader}>
                <Text style={styles.userName}>Ramesh Choudhary</Text>
                <Text style={styles.reviewDate}>09 April 2025</Text>
              </View>
              <View style={styles.designationView}>
                <Text style={styles.userRole}>Software Engineer</Text>
                <Text style={styles.reviewRating}>★★★★☆</Text>
              </View>
              <Text style={styles.reviewText}>
                We are very happy with the service from Trippr. They offer
                competitive prices and excellent...
              </Text>
            </View>
          </View>
          <View style={styles.reviewItem}>
            <View style={styles.reviewContent}>
              <View style={styles.reviewHeader}>
                <Text style={styles.userName}>Skylar Dias</Text>
                <Text style={styles.reviewDate}>20 January 2025</Text>
              </View>
              <View style={styles.designationView}>
                <Text style={styles.userRole}>Banker</Text>
                <Text style={styles.reviewRating}>★★★★☆</Text>
              </View>
              <Text style={styles.reviewText}>
                Trippr's services have been incredibly helpful. Their low prices
                and excellent...
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.showAllButton}>
            <Text style={styles.showAllText}>Show All</Text>
          </TouchableOpacity>
        </View> */}
    </ScrollView>
    </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
  },
  main: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  gradientBackground: {
    flex: 1,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 8,
  },
  backIcon: {
    height: 24,
    width: 24,
  },
  headerTitle: {
    fontFamily: Fonts.ManropeSemiBold,
    fontSize: 20,
    color: Colors.Black,
    marginLeft: 16,
  },
  imageSlider: {
    marginBottom: 24,
    justifyContent: 'center',
    alignItems: 'center',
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
  mainImage: {
    width: '90%',
    height: Sizes._227,
    alignSelf: 'center',
    borderRadius: 8,
  },
  thumbnails: {
    marginTop: 12,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 8,
  },
  selected: {
    borderWidth: 2,
    borderColor: '#3b82f6',
  },
  details: {
    backgroundColor: 'rgba(166, 206, 242, 0.15)',
    padding: 20,
    borderRadius: 20,
    marginBottom: 24,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 4,
    // elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    fontFamily: Fonts.ManropeBold,
    color: '#000000',
  },
  descriptionView: {
    // flexDirection: 'row',
    // alignItems: 'center',
    // marginBottom: 16,
  },
  description: {
    fontSize: Sizes._14,
    color: '#596780',
    fontFamily: Fonts.ManropeRegular,
    textAlign: 'justify',
    lineHeight: 20,
  },
  readmore: {
    fontSize: Sizes._14,
    color: '#596780',
    fontFamily: Fonts.ManropeRegular,
    marginBottom: 10,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  stars: {
    color: '#FBBF24',
    fontSize: Sizes._16,
    marginRight: 8,
  },
  review: {
    fontSize: Sizes._14,
    color: '#596780',
    fontFamily: Fonts.ManropeRegular,
  },
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  label: {
    fontSize: Sizes._14,
    color: '#90A3BF',
    fontFamily: Fonts.ManropeRegular,
    marginBottom: 4,
  },
  value: {
    fontSize: Sizes._14,
    fontWeight: '600',
    fontFamily: Fonts.ManropeSemiBold,
    color: '#596780',
  },
  features: {
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    fontFamily: Fonts.ManropeRegular,
    fontSize: Sizes._14,
    color: '#999999',
  },
  note: {
    fontSize: 12,
    color: '#7F7F73',
    marginBottom: 20,
    fontFamily: Fonts.ManropeRegular,
  },
  price: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amount: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0056FB',
    fontFamily: Fonts.ManropeBold,
  },
  rentButton: {
    backgroundColor: '#0056FB',
    paddingVertical: 8,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  rentButtonText: {
    color: '#FFFFFF',
    fontSize: Sizes._16,
    fontWeight: 'bold',
    fontFamily: Fonts.ManropeBold,
  },
  disabledButton: {
    opacity: 0.6,
  },
  sliderDirectionView: {
    position: 'absolute',
    left: 5,
    backgroundColor: 'black',
    borderRadius: 100,
    height: 30,
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sliderDirectionViewRight: {
    position: 'absolute',
    right: 5,
    backgroundColor: 'black',
    borderRadius: 100,
    height: 30,
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    // backgroundColor: '#FFFFFF',
    // padding: 16,
    // borderRadius: 16,
    marginBottom: 24,
    // shadowColor: '#000',
    // shadowOffset: {width: 0, height: 2},
    // shadowOpacity: 0.1,
    // shadowRadius: 4,
    // elevation: 3,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    fontFamily: Fonts.ManropeBold,
    color: '#1F2937',
  },
  exclusionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  safetyItemView: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  SafetyIcon: {
    width: 25,
    height: 25,
    marginRight: 6,
  },
  safetyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  exclusionText: {
    fontSize: Sizes._14,
    color: '#4B5563',
    fontFamily: Fonts.ManropeRegular,
  },
  safetyText: {
    fontSize: Sizes._14,
    color: '#4B5563',
    fontFamily: Fonts.ManropeRegular,
  },
  reviewCountContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    // alignSelf: 'flex-start',
    // marginBottom: 16,
  },
  reviewCount: {
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 4,
    backgroundColor: '#0056FB',
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: Sizes._14,
    fontFamily: Fonts.ManropeBold,
  },
  reviewItem: {
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingBottom: 16,
  },
  reviewContent: {
    flex: 1,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginBottom: 4,
  },
  designationView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  userName: {
    fontWeight: '600',
    fontSize: Sizes._16,
    fontFamily: Fonts.ManropeSemiBold,
    color: '#1F2937',
  },
  reviewDate: {
    fontSize: 12,
    color: '#6B7280',
    fontFamily: Fonts.ManropeRegular,
  },
  userRole: {
    fontSize: Sizes._14,
    color: '#6B7280',
    marginBottom: 4,
    fontFamily: Fonts.ManropeRegular,
  },
  reviewRating: {
    fontSize: Sizes._16,
    color: '#FBBF24',
    marginBottom: 4,
  },
  reviewText: {
    fontSize: Sizes._14,
    color: '#4B5563',
    fontFamily: Fonts.ManropeRegular,
  },
  showAllButton: {
    alignItems: 'center',
    marginTop: 16,
  },
  showAllText: {
    color: '#3B82F6',
    fontSize: Sizes._16,
    fontWeight: '600',
    fontFamily: Fonts.ManropeSemiBold,
  },
});

const SwiperItem = ({item, index}) => {
  console.log('item::::===', item);
  return(
    <View
    key={index + 'oo'}
    style={{
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      width: Dimensions.get('window').width,
    }
    }
      >
    <Image
    key={index + 'dfjk'}
    source={{ uri: 'https://fastly.picsum.photos/id/90/200/300.jpg?hmac=yKaRyhG3EFez3DuYnuPdh29pSCXLc8DDXROYdKQQp30'}} // later uri: item?.img
    style={styles.mainImage}
    resizeMode="cover"
  />
  </View>
  );
};

export default CarDetails;
