import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

type HomeScreenHeaderProps = {
  location: string;
  onLocationPress: () => void;
  onProfilePress: () => void;
  userImage: string;
};

const HomeScreenHeader: React.FC<HomeScreenHeaderProps> = ({
  location,
  onLocationPress,
  onProfilePress,
  userImage,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onLocationPress} style={styles.locationBox}>
        <Ionicons name="location-sharp" size={18} color="#FF5A5F" />
        <Text style={styles.locationText}>{location}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onProfilePress}>
        <Image source={{ uri: userImage }} style={styles.avatar} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#DADAE0',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  locationText: {
    marginLeft: 6,
    fontSize: 18,
    fontWeight: '500',
    color: '#4C7376',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 14,
  },
});

export default HomeScreenHeader;
