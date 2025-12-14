import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import LinearGradient from 'react-native-linear-gradient';

interface HotelGridCardProps {
  imgUrl: [];
  name: string;
  city: string;
  rating: number;
  reviews?: number;
  pricePerNight: number;
  isBookmarked: boolean;
  onBookmarkToggle?: () => void;
  onPress?: () => {}
}

const HotelGridCard: React.FC<HotelGridCardProps> = ({
  imgUrl,
  name,
  city: location,
  rating,
  pricePerNight:price,
  isBookmarked,
  onBookmarkToggle,
  onPress,
}) => {
  const image = `https://bbqbcsepkrwnyqxscnom.supabase.co/storage/v1/object/public/tempstays/${imgUrl[0]}`;
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.card}>
      <ImageBackground source={{uri: image}} style={styles.image} imageStyle={styles.imageBorder}>
        {/* Gradient Overlay */}
        <LinearGradient
          colors={['transparent', 'rgba(0, 0, 0, 0.6)', 'rgba(0, 0, 0, 0.9)']}
          style={styles.overlay}
        >
          <View style={styles.content}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.location}>{location}</Text>
            <View style={styles.footer}>
              <Text style={styles.price}>
                ₹{price} <Text style={styles.perNight}>/ night</Text>
              </Text>
              {/* <TouchableOpacity onPress={onBookmarkToggle}>
                <FontAwesome
                  name={isBookmarked ? 'bookmark' : 'bookmark-o'}
                  color={isBookmarked ? '#1AB65C' : '#999'}
                  size={20}
                />
              </TouchableOpacity> */}
            </View>
          </View>
        </LinearGradient>

        {/* Rating Badge */}
        <View style={styles.ratingBadge}>
          <FontAwesome name="star" color="#fff" size={12} style={styles.starIcon} />
          <Text style={styles.ratingBadgeText}>{rating.toFixed(1)}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 260,
    height: 350,
    borderRadius: 36,
    overflow: 'hidden',
    marginRight: 20,
    // elevation: 1,
    // backgroundColor: '#000',
  },
  image: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  imageBorder: {
    borderRadius: 36,
  },
  overlay: {
    // position: 'absolute',
    // bottom: 0,
    // left: 0,
    // right: 0,
    height: '50%',
    justifyContent: 'flex-end',
  },
  content: {
    gap: 4,
    padding: 24,
    // borderRadius: 36,
    // borderBottomLeftRadius: 36,
    // borderBottomRightRadius: 36,
  },
  ratingBadge: {
    position: 'absolute',
    top: 20,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1AB65C',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  ratingBadgeText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  name: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  location: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '400',
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  price: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 20,
  },
  perNight: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '400',
  },
  starIcon: {
    marginRight: 4,
  },
});

export default HotelGridCard;
