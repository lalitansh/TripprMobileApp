import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import axios from 'axios';
import Fuse from 'fuse.js';
import { Images } from '../../assets/images';
import { Fonts } from '../../assets/fonts';
import { googleMapApiKey } from '../constants/apiConstant';
import axiosCall from '../../network/api';
import { olaApi } from '../../constants/apiConstant';

const SearchableDataList = ({ apiUrl, searchKey, displayFields, onItemSelect }) => {
  const [data, setData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    fetchSuggestions(searchQuery);
  }, [searchQuery]);

  const fetchSuggestions = async (query) => {
    try {
      console.log(`${olaApi.places}autocomplete?input=${query}&api_key=${googleMapApiKey}`);
      const response = await axiosCall.get(`${olaApi.places}autocomplete?input=${query}&api_key=${googleMapApiKey}`);
      const suggestions = response.data?.predictions?.map(prediction => ({
        label: prediction.structured_formatting.main_text,
        value: prediction.description,
        place_id: prediction.place_id,
        location: prediction.geometry.location,
      }));

      setData(suggestions || []);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  };

  useEffect(() => {
    if (searchQuery === '') {
      setFilteredData([]);
      return;
    }

    const fuseOptions = {
      keys: ['label'], // Assuming the searchKey is 'label'
      threshold: 0.3,
    };

    const fuse = new Fuse(data, fuseOptions);
    const results = fuse.search(searchQuery);
    setFilteredData(results.map(result => result.item).slice(0, 20)); // Limit to 20 items
  }, [searchQuery, data]);

  const handleItemSelect = (item) => {
    onItemSelect(item);
    setSearchQuery('');
    setFilteredData([]);
  };

  return (
    <>
      <View style={styles.container}>
        <Image source={Images.CAR} resizeMode="contain" style={{
          marginRight: 10,
          width: 40,
          height: 40,
        }} />
        <TextInput
          placeholder={'Search to start'}
          value={searchQuery}
          onChangeText={text => setSearchQuery(text)}
          style={styles.searchInput}
        />

        {filteredData.length === 0 && searchQuery !== '' && (
          <Text>No results found for "{searchQuery}".</Text>
        )}
      </View>
      {filteredData.length > 0 && (
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.place_id}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleItemSelect(item)}>
              <View style={styles.listItem}>
                {/* <Text style={styles.symbolText}>{item.label}</Text> */}
                <View style={styles.descriptionContainer}>
                  <Text style={styles.descriptionText}>
                    <Text style={styles.highlight}>{item.value}</Text>
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  searchInput: {
    flex: 1,
    color: '#666',
    fontSize: 16,
    height: '100%',
    fontFamily: Fonts.ManropeRegular,
  },
  listItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  symbolText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  descriptionContainer: {
    justifyContent: 'space-between',
  },
  descriptionText: {
    fontSize: 14,
    color: '#666',
  },
  highlight: {
    color: '#007bff', // Blue color for highlighting
  },
});

export default SearchableDataList;
