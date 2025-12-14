import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {Routes} from '../../navigation/routes';
import {Fonts} from '../../assets/fonts';
import { Images } from '../../assets/images';

const CarCard = ({car, navigation, isAirPortRide = false}: any) => {
  const { images = [] } = car || {};
  const [isAC, setIsAC] = useState(true);
  const fallbackImage = car.images?.[0];

  const rawImageName = (isAirPortRide ? car.img_url : car.imgUrl) || fallbackImage;

  const imageUrl = rawImageName ? `https://bbqbcsepkrwnyqxscnom.supabase.co/storage/v1/object/public/tempvehicles/${encodeURIComponent(rawImageName)}` : null;

  const navigate = () => {
    navigation.navigate(Routes.CarDetails, {car, navigation, isAC, isAirPortRide});
  };

  return (
    <View style={styles.container}>
      <View style={styles.imageWrapper}>
        {imageUrl ? (
          <Image source={{uri: imageUrl}} style={styles.carImage} />
        ) : (
          <Image source={Images.carPlaceholder} style={styles.carImage} />
        )}

        {/* Overlay Toggle */}
        <View style={styles.toggleOverlay}>
          <TouchableOpacity
            style={[styles.toggleButton, isAC && styles.activeButton]}
            onPress={() => setIsAC(true)}>
            <Text style={[styles.toggleText, isAC && styles.activeText]}>AC</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, !isAC && styles.activeButton]}
            onPress={() => setIsAC(false)}>
            <Text style={[styles.toggleText, !isAC && styles.activeText]}>Non-AC</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.featuresContainer}>
        <View style={styles.feature}>
          <Image
            style={styles.featureIcon}
            resizeMode="contain"
            source={require('../../assets/images/guests.png')}
          />
          <Text style={styles.featureText}>{car.maxCapacity} Seater</Text>
        </View>
        {!isAirPortRide && (
          <View style={styles.feature}>
            <Image
              style={styles.featureIcon}
              resizeMode="contain"
              source={require('../../assets/images/odometer.png')}
            />
            <Text style={styles.featureText}>
              ₹{isAC ? car.acPricePerKm : car.nonAcPricePerKm}/km
            </Text>
          </View>
        )}
      </View>
      {/* </LinearGradient> */}

      {/* </View> */}

      <View style={styles.separator} />

      <View style={styles.cardContent}>
        <View style={styles.priceRow}>
          <Text style={styles.carName}>
            {car.make} {car.model}
          </Text>
          {!isAirPortRide ? (
            <Text style={styles.carPrice}>
              ₹{isAC ? car?.acTotal : car?.nonAcTotal}
            </Text>
          ) : (
            <Text style={styles.carPrice}>₹{car?.price}</Text>
          )}
        </View>

        <View
          style={[
            styles.bookingInfo,
            {justifyContent: isAirPortRide ? 'flex-end' : 'space-between'},
          ]}>
          {!isAirPortRide && (
            <View>
              <Text style={styles.descriptionText}>
                Book now at just
                <Text style={styles.priceAmount}>
                  {'\u00A0'.repeat(2)}₹
                  {isAC
                    ? car?.acInstantBookingPrice
                    : car?.nonAcInstantBookingPrice}
                </Text>
              </Text>
              <Text style={styles.descriptionText}>Pay the rest later</Text>
            </View>
          )}
          <TouchableOpacity style={styles.rentButton} onPress={navigate}>
            <Text style={styles.buttonText}>Rent Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20, // smooth corners
    backgroundColor: '#fff',
    margin: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5, // Android shadow
    overflow: 'hidden',
  },
  gradientBackground: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  imageWrapper: {
    position: 'relative',
    backgroundColor: '#EDEDED', // upper part
    alignItems: 'center',
  },
  carImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    alignSelf: 'center',
    // marginTop: 8,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
  },
  feature: {
    alignItems: 'center',
  },
  featureIcon: {
    width: 22,
    height: 22,
    tintColor: '#90A3BF',
    // marginBottom: 4,
  },
  featureText: {
    fontSize: 14,
    color: '#AAAAAA',
    fontFamily: Fonts.ManropeMedium,
  },
  separator: {
    height: 1,
    backgroundColor: '#AAAAAA',
    marginHorizontal: 16,
    marginTop: 4,
  },
  cardContent: {
    padding: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  carName: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: Fonts.ManropeBold,
    color: '#000',
    opacity: 0.7,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleText: {
    // marginRight: 8,
    fontSize: 14,
    fontFamily: Fonts.ManropeRegular,
    color: '#666',
  },
  carPrice: {
    fontSize: 22,
    color: '#0056FB',
    fontWeight: 'bold',
    fontFamily: Fonts.ManropeBold,
    marginTop: 4,
    marginBottom: 12,
  },
  bookingInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  descriptionText: {
    fontSize: 12,
    color: '#888',
    verticalAlign: 'middle',
    fontFamily: Fonts.ManropeRegular,
  },
  priceAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0056FB',
    fontFamily: Fonts.ManropeBold,
    marginVertical: 2,
  },
  rentButton: {
    backgroundColor: '#0056FB',
    paddingVertical: 8,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontFamily: Fonts.ManropeBold,
    fontSize: 14,
  },
  toggleOverlay: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  toggleButton: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  activeButton: {
    backgroundColor: '#CCE7FF',
  },
  activeText: {
    color: '#0056FB',
    fontWeight: 'bold',
  },
});

export default CarCard;
