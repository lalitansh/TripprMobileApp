import React, { useEffect, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchBar from '../../components/HomeStay/SearchBar';
import TagFilter from '../../components/HomeStay/TagFilter';
import HotelListCard from '../../components/HomeStay/HotelListCard';
import SectionHeader from '../../components/HomeStay/SectionHeader';
import HotelGridCard from '../../components/HomeStay/HotelGridCard';
import LinearGradient from 'react-native-linear-gradient';
import axiosCall from '../../network/api';
import { activeBaseURL } from '../../constants/apiConstant';
import { recentHotels } from '../../utils/constants';

// const filterTags = ['Recommended', 'Popular', 'Trending', 'Nearby'];

const StayHomeScreen = ({ navigation }) => {
  const [filterTags, setFilterTags] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [selectedTag, setSelectedTag] = useState('Recommended');
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    fetchPropertyDetails();
    fetchPropertyTags();
  }, []);

  const fetchPropertyDetails = async () => {
    try {
      const response = await axiosCall.get(`${activeBaseURL}properties/search`);
      const hotels = response.data.res.map(mapApiPropertyToHotelCard);
      setProperties(hotels);
      console.log('Mapped Hotels:', hotels);
      // console.log('Properties Data:', response.data.res);
    } catch (error) {
      console.error('Error fetching properties:', error);
    }
  };

  const fetchPropertyTags = async () => {
    try {
      const { data } = await axiosCall.get(`${activeBaseURL}properties/tag`);
      let tags = data?.tags;
      tags =  ['Recommended', ...tags.filter((tag:string) => tag !== 'Recommended')];
      setFilterTags(tags);
    } catch (error) {
      console.error('Error fetching tags:', error);
    }
  };

  const mapApiPropertyToHotelCard = (item) => ({
    imgUrl: item.imgUrl,
    id: String(item.id),
    name: item.name,
    city: item.city,
    pricePerNight: item.pricePerNight,
    rating: 4.5,
    reviews: 100 + Math.floor(Math.random() * 5000), // random for demo
  });

  const handleNavigate = (item) => {
    let itemAdditional = {
      numberOfDays : 1,
    };
    navigation.navigate('StayHotelDetailScreen', {...item, ...itemAdditional, navigation});
  };

  return (
    <LinearGradient
      colors={['#FFFFFF', '#F5F5F5']}
      style={styles.gradientBackground}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          {/* <View style={styles.header}>
              <Text style={styles.greeting}>Hello, Daniel 👋</Text>
            </View> */}

          <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('StayHotelBookingScreen')}>
            <SearchBar editable={false} value={searchText} onChangeText={setSearchText} />
          </TouchableOpacity>

          <ScrollView style={styles.tagsContainer}
            horizontal
            showsHorizontalScrollIndicator={false}>
              {filterTags.map(tag => (
                <TagFilter
                  key={tag}
                  label={tag}
                  isActive={selectedTag === tag}
                  onPress={() => setSelectedTag(tag)}
                />
              ))}
          </ScrollView>

          <FlatList
            data={properties}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <HotelGridCard onPress={() => handleNavigate(item)} {...item} />}
            horizontal
            showsHorizontalScrollIndicator={false}
            // eslint-disable-next-line react-native/no-inline-styles
            style={{ marginTop: 16 }}
            // eslint-disable-next-line react-native/no-inline-styles
            contentContainerStyle={{ paddingHorizontal: 16 }}
          />

          <SectionHeader
            title="Recent Hotels"
            onSeeAllPress={() => {
              // Navigate or perform action
            }}
          />

          <View style={styles.recentHotelsContainer}>
            {recentHotels.map((item) => (
              <HotelListCard {...item} key={item.id} />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
  },
  container: {
    flex: 1,
    // backgroundColor: 'white',
  },
  header: {
    paddingHorizontal: 16,
    marginTop: 12,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '600',
  },
  tagsContainer: {
    flexDirection: 'row',
    marginVertical: 12,
    marginHorizontal: 16,
  },
  recentHotelsContainer: {
    paddingHorizontal: 16,
  },
});

export default StayHomeScreen;
