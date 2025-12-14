import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

interface HotelListCardProps {
  image: any;
  imgUrl: any;
  name: string;
  city: string;
  rating: number;
  reviews?: number;
  pricePerNight: number;
  isBookmarked: boolean;
  onBookmarkToggle?: () => void;
  onPress?: () => {}
}

const HotelListCard: React.FC<HotelListCardProps> = ({
  image,
  name,
  city,
  location,
  rating,
  reviews,
  pricePerNight,
  price,
  isBookmarked,
  onBookmarkToggle,
  imgUrl,
  onPress,
}) => {
  let img = '';
  if(imgUrl && Array.isArray(imgUrl)){
     img = `https://bbqbcsepkrwnyqxscnom.supabase.co/storage/v1/object/public/tempstays/${imgUrl[0]}`;
  }

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
    <View style={styles.card}>
      <Image source={ image ? image : {uri : img}} style={styles.image} />
      <View style={styles.infoContainer}>
            <View style={{flex: 0.8}}>
            <Text numberOfLines={2} style={styles.name}>{name}</Text>
            <Text numberOfLines={2} style={styles.location}>{city ? city : location}</Text>
            </View>
            <View style={{flex: 0.4}}>
              <Text style={styles.price}>₹{pricePerNight ? pricePerNight : price}</Text>

            <Text style={styles.perNight}>/ night</Text>
            </View>



            {/* <View style={styles.ratingRow}>
              <Text style={styles.rating}>⭐ {rating.toFixed(1)}</Text>
              {reviews && <Text style={styles.reviews}>({reviews.toLocaleString()} reviews)</Text>}
            </View> */}
        </View>


          {/* <TouchableOpacity onPress={onBookmarkToggle}>
            <FontAwesome name={isBookmarked ? 'bookmark' : 'bookmark-o'} color={isBookmarked ? '#00C853' : '#999'} size={20} />
          </TouchableOpacity> */}
    </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 16,
    backgroundColor: '#fff',
    marginBottom: 16,
    overflow: 'hidden',
    padding: 16,
    paddingRight: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 1,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 12,
  },
  infoContainer: {
    flex: 1,
    flexDirection: 'row',
    // marginLeft: 12,
    justifyContent: 'space-between',
    marginRight: 0,
    marginLeft: 8,
  },
  rowTop: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  name: {
    fontWeight: '600',
    fontSize: 18,
    width: '100%',
  },
  location: {
    color: '#999',
    fontSize: 13,
    marginTop: 8,
  },
  rowBottom: {
    // flexDirection: 'column',
    // justifyContent: 'space-between',
    // alignItems: 'flex-end',
    // gap: 2,
    // paddingVertical: 6,
    flex: 0.6,
    backgroundColor: 'green',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 12,
    color: '#00C853',
    fontWeight: '500',
  },
  reviews: {
    fontSize: 12,
    color: '#aaa',
    marginLeft: 6,
  },
  priceContainer: {
    // flexDirection: 'column',
    // alignItems: 'flex-end',
  },
  price: {
    fontWeight: '600',
    fontSize: 18,
    color: '#00C853',
    textAlign: 'right',
  },
  perNight: {
    fontSize: 10,
    color: '#aaa',
    textAlign: 'center',
  },
});

export default HotelListCard;
