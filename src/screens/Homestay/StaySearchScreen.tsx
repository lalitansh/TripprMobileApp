import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Keyboard,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';

import SearchBar from '../../components/HomeStay/SearchBar';
import TagFilter from '../../components/HomeStay/TagFilter';
import HotelListCard from '../../components/HomeStay/HotelListCard';
import SectionHeader from '../../components/HomeStay/SectionHeader';
import SearchHistoryItem from '../../components/HomeStay/SearchHistoryItem';
import axiosCall from '../../network/api';
import { activeBaseURL } from '../../constants/apiConstant';
import { calculateDaysBetween } from '../../utils/helper';
import ProgressBarView from '../../components/ProgressBarView';
import CustomHeader from '../../components/CustomHeader';
import { recentSearches } from '../../utils/constants';

const filterTags = ['All Hotel', 'Recommended', 'Popular', 'Trending'];

const StaySearchScreen = (props) => {
  const [searchText, setSearchText] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [listData, setListData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTag, setSelectedTag] = useState('All Hotel');
  const [history, setHistory] = useState(recentSearches);
  const inputRef = useRef<TextInput>(null);

  const params = props?.route?.params || {};
  const { checkIn = '', checkOut = '', guestCount = '', location = '', navigation = {} } = params || {};

  useEffect(() => {
    callAPI();
  }, []);

  const callAPI = async () => {
    try {
      setIsLoading(true);
      const response = await axiosCall.get(`${activeBaseURL}properties?location=${location}&numberOfDays=${calculateDaysBetween(checkIn, checkOut)}&guestCount=${guestCount}&checkIn=${checkIn}&checkOut=${checkOut}`);
      if (!response?.status === 200) {
        throw new Error('Failed to fetch cities');
      }
      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
      setListData(response?.data?.res);
    } catch (error) {
      setIsLoading(false);
      console.error('Error fetching cities:', error);
    }
  };

  const handleRemoveHistoryItem = (text: string) => {
    setHistory(prev => prev.filter(item => item !== text));
  };

  const handleSelectHistoryItem = (text: string) => {
    setSearchText(text);
    setSearchFocused(false);
    Keyboard.dismiss();
  };

  const onPressItem = (item) => {
    let itemAdditional = {
      numberOfDays : calculateDaysBetween(checkIn, checkOut),
    };
    navigation.navigate('StayHotelDetailScreen', {...item, ...itemAdditional, navigation});
  };

  return (
    <SafeAreaView style={styles.container}>
    <CustomHeader title="Hotels" navigation={navigation}  />

      <ProgressBarView visible={isLoading} />

      {/* Search Row */}
      {/* <SearchBar
        value={searchText}
        onChangeText={setSearchText}
        onFilterPress={() => console.log('Open filters')}
        // we can optionally use a ref for focus handling, or wrap with a Touchable
      /> */}

      {/* Tag Filters */}
      {/* {!searchFocused && (
        <ScrollView style={styles.tagsContainer}
          horizontal
          showsHorizontalScrollIndicator={false}>
            {filterTags.map((tag, index) => (
              <View key={tag} style={{ marginRight: index !== filterTags.length - 1 ? 12 : 0 }}>
                <TagFilter
                key={tag}
                label={tag}
                isActive={selectedTag === tag}
                onPress={() => setSelectedTag(tag)}
                />
              </View>
            ))}
        </ScrollView>
      )} */}

      {/* Search History or Results */}
      {searchFocused ? (
        <View>
          <Text style={styles.sectionTitle}>Recent</Text>
          {history.map(item => (
            <SearchHistoryItem
              key={item}
              text={item}
              onRemove={() => handleRemoveHistoryItem(item)}
              onSelect={() => handleSelectHistoryItem(item)}
            />
          ))}
        </View>
      ) : (
        <>
          {/* <SectionHeader title={`Recommended (${searchResults.length})`} /> */}
          <FlatList
            data={listData}
            keyExtractor={item => item.id}
            renderItem={({ item }) => <HotelListCard onPress={()=> onPressItem(item)} {...item} />}
            contentContainerStyle={styles.resultsList}
            showsVerticalScrollIndicator={false}
          />
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    // paddingTop: 8,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  filterBtn: {
    marginLeft: 12,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  tagsContainer: {
    flexDirection: 'row',
    marginVertical: 12,
    marginHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  resultsList: {
    paddingHorizontal: 16,
    paddingBottom: 120,
    marginTop: 16,
  },
});

export default StaySearchScreen;
