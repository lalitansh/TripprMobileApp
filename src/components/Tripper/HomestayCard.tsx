import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const {width} = Dimensions.get('window');

const HomestayCard = ({car, navigation, pickUpLocation}) => {
  const imageUrl = `https://bbqbcsepkrwnyqxscnom.supabase.co/storage/v1/object/public/tempstays/${car?.imgUrl[0]}`;

  const nav = () => {
    navigation.navigate('HotelDetails', {car, navigation, pickUpLocation});
  };

  const getTopThreeMainText = (attractions: any) => {
    if (!Array.isArray(attractions) || attractions.length === 0) {
      return [];
    }
    return attractions
      .map(attraction => attraction.structured_formatting?.main_text)
      .filter(Boolean)
      .slice(0, 3);
  };

  const topThreeMainTexts = getTopThreeMainText(car?.attractions?.predictions);

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{uri: imageUrl}} style={styles.image} />
        <View style={styles.ratingContainer}>
          <Text style={styles.ratingText}>⭐ 4.5</Text>
          <Text style={styles.reviewText}>(20 Reviews)</Text>
        </View>
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{car?.name}</Text>
        <View style={styles.featuresContainer}>
          <FeatureItem icon="✔" text="Free Cancellation" />
          <FeatureItem icon="🍽" text="Breakfast & Dinner" />
          <FeatureItem icon="📶" text="Free Wi-Fi" />
        </View>
        {/* <View style={styles.locationContainer}>
          <FeatureItem icon="🚶" text="2 mins walk from bus stand" />
          <FeatureItem icon="🚆" text="3 km from Railway station" />
        </View> */}
        <View style={styles.attractionsContainer}>
          <Text style={styles.sectionTitle}>Attractions nearby</Text>
          {topThreeMainTexts?.length > 0 ? (
            topThreeMainTexts.map((text, index) => (
              <Text key={index} style={styles.attractionText}>
                • {text}
              </Text>
            ))
          ) : (
            <Text style={styles.noAttractionsText}>
              No nearby places fetched.
            </Text>
          )}
        </View>
        <View style={styles.footer}>
          <View>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>{car?.pricePerNight}</Text>
              <Text style={styles.perNight}>/night</Text>
            </View>
            <Text style={styles.totalPrice}>₹{car?.total} total</Text>
          </View>
          <TouchableOpacity style={styles.bookButton} onPress={nav}>
            <Text style={styles.bookButtonText}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const FeatureItem = ({icon, text}) => (
  <View style={styles.featureItem}>
    <Text style={styles.featureIcon}>{icon}</Text>
    <Text style={styles.featureText}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    width: width - 32,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  ratingContainer: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 4,
  },
  reviewText: {
    color: '#ffffff',
    fontSize: 12,
  },
  contentContainer: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  locationContainer: {
    marginBottom: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#666666',
  },
  attractionsContainer: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  attractionText: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  noAttractionsText: {
    fontSize: 14,
    color: '#999999',
    fontStyle: 'italic',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0066CC',
  },
  perNight: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 4,
  },
  totalPrice: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
  },
  bookButton: {
    backgroundColor: '#0066CC',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  bookButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomestayCard;
