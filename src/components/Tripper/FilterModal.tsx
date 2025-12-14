import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import { Sizes } from '../../utils/sizes';
import Slider from '@react-native-community/slider';


type FilterModalProps = {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: {
    placeType: Record<string, boolean>;
    priceType: Record<string, boolean>;
    priceRange: number;
    landmarks: Record<string, boolean>;
    amenities: Record<string, boolean>;
    ratings: Record<string, boolean>;
    distance: Record<string, boolean>;
    attractions: Record<string, boolean>;
  }) => void;
};
const { width, height } = Dimensions.get('window');


const FilterModal: React.FC<FilterModalProps> = ({ visible, onClose, onApply }) => {
  // Filter state
  const [placeType, setPlaceType] = useState<Record<string, boolean>>({
    'Home stays': true,
    'Flats/Apartments': true,
    'Hotels': false,
  });

  const [priceType, setPriceType] = useState<Record<string, boolean>>({
    'Price/night': true,
    'Price/week': false,
    'Price/month': false,
  });

  const [priceRange, setPriceRange] = useState<number>(1500);
  const maxPrice = 10000;

  const [landmarks, setLandmarks] = useState<Record<string, boolean>>({
    'Sri Rajeswari Hospital': true,
    'Club mahindra': true,
    'Crystal Hall': false,
  });

  const [amenities, setAmenities] = useState<Record<string, boolean>>({
    'A/c': true,
    'TV': true,
    'Heating': true,
    'Wifi': false,
    'CCTV': false,
  });

  const [ratings, setRatings] = useState<Record<string, boolean>>({
    'Above 4 star rating': true,
    'Above 3 star rating': true,
  });

  const [distance, setDistance] = useState<Record<string, boolean>>({
    'within 5 km from Airport': true,
    'within 5 km from Railway station': true,
    'within 5 km from local bus stand': false,
  });

  const [attractions, setAttractions] = useState<Record<string, boolean>>({
    'Raja seat': true,
    'Abbi falls': false,
    'Mandalpatti': false,
  });

  // Toggle function for checkboxes
  const toggleSelection = (section: string, item: string) => {
    switch(section) {
      case 'placeType':
        setPlaceType({...placeType, [item]: !placeType[item]});
        break;
      case 'priceType':
        // Exclusive selection for price type
        const newPriceType = {
          'Price/night': false,
          'Price/week': false,
          'Price/month': false,
        };
        newPriceType[item] = true;
        setPriceType(newPriceType);
        break;
      case 'landmarks':
        setLandmarks({...landmarks, [item]: !landmarks[item]});
        break;
      case 'amenities':
        setAmenities({...amenities, [item]: !amenities[item]});
        break;
      case 'ratings':
        setRatings({...ratings, [item]: !ratings[item]});
        break;
      case 'distance':
        setDistance({...distance, [item]: !distance[item]});
        break;
      case 'attractions':
        setAttractions({...attractions, [item]: !attractions[item]});
        break;
      default:
        break;
    }
  };

  // Build filter options with counts
  const placeTypeWithCount = [
    { name: 'Home stays', count: 10 },
    { name: 'Flats/Apartments', count: 12 },
    { name: 'Hotels', count: 16 },
  ];

  // Apply filters and close modal
  const handleApply = () => {
    const filters = {
      placeType,
      priceType,
      priceRange,
      landmarks,
      amenities,
      ratings,
      distance,
      attractions,
    };

    onApply(filters);
    onClose();
  };

  // Reset all filters
  const resetFilters = () => {
    setPlaceType({
      'Home stays': false,
      'Flats/Apartments': false,
      'Hotels': false,
    });

    setPriceType({
      'Price/night': true,
      'Price/week': false,
      'Price/month': false,
    });

    setPriceRange(0);

    setLandmarks({
      'Sri Rajeswari Hospital': false,
      'Club mahindra': false,
      'Crystal Hall': false,
    });

    setAmenities({
      'A/c': false,
      'TV': false,
      'Heating': false,
      'Wifi': false,
      'CCTV': false,
    });

    setRatings({
      'Above 4 star rating': false,
      'Above 3 star rating': false,
    });

    setDistance({
      'within 5 km from Airport': false,
      'within 5 km from Railway station': false,
      'within 5 km from local bus stand': false,
    });

    setAttractions({
      'Raja seat': false,
      'Abbi falls': false,
      'Mandalpatti': false,
    });
  };

  const renderCheckbox = (section: string, item: string, count: number | null = null) => {
    let isChecked = false;

    switch(section) {
      case 'placeType':
        isChecked = placeType[item];
        break;
      case 'priceType':
        isChecked = priceType[item];
        break;
      case 'landmarks':
        isChecked = landmarks[item];
        break;
      case 'amenities':
        isChecked = amenities[item];
        break;
      case 'ratings':
        isChecked = ratings[item];
        break;
      case 'distance':
        isChecked = distance[item];
        break;
      case 'attractions':
        isChecked = attractions[item];
        break;
      default:
        break;
    }

    return (
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => toggleSelection(section, item)}
      >
        <View style={[
          styles.checkbox,
          isChecked && styles.checkboxChecked,
        ]}>
          {isChecked && <View style={styles.checkMark} />}
        </View>
        <Text style={styles.checkboxLabel}>{item}</Text>
        {count !== null && (
          <Text style={styles.countLabel}>({count})</Text>
        )}
      </TouchableOpacity>
    );
  };

  const renderSectionTitle = (title: string) => (
    <Text style={styles.sectionTitle}>{title}</Text>
  );

  return (
    <Modal
      animationType="slide"
      transparent={true}
      presentationStyle ="overFullScreen"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Filters</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>×</Text>
            </TouchableOpacity>
          </View>

          {/* Filter content */}
          <ScrollView style={styles.scrollContent}>
            {/* Type of place */}
            {renderSectionTitle('Type of place')}
            {placeTypeWithCount.map(item => (
              <View key={item.name}>
                {renderCheckbox('placeType', item.name, item.count)}
              </View>
            ))}

            {/* Price */}
            {renderSectionTitle('Price')}
            <View style={styles.priceTypeContainer}>
              {Object.keys(priceType).map(item => (
                <View key={item}>
                  {renderCheckbox('priceType', item)}
                </View>
              ))}
            </View>

            <View style={styles.sliderContainer}>
              <View style={styles.priceTagContainer}>
                <View style={styles.priceTag}>
                  <Text style={styles.priceTagText}>₹{priceRange}</Text>
                </View>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={maxPrice}
                value={priceRange}
                onValueChange={(val:number) => setPriceRange(Math.round(val))}
                minimumTrackTintColor={Colors.Blue}
                maximumTrackTintColor="#DCDCDC"
                thumbTintColor={Colors.Blue}
              />
              <View style={styles.priceRangeTextContainer}>
                <Text style={styles.minPriceText}>₹0</Text>
                <Text style={styles.maxPriceText}>Max: ₹{maxPrice}+</Text>
              </View>
            </View>

            {/* Landmark */}
            {renderSectionTitle('Landmark')}
            {Object.keys(landmarks).map(item => (
              <View key={item}>
                {renderCheckbox('landmarks', item)}
              </View>
            ))}

            {/* Amenities */}
            {renderSectionTitle('Amenities')}
            <View style={styles.amenitiesContainer}>
              {Object.keys(amenities).map((item, index) => (
                <View key={item} style={[
                  styles.amenityItem,
                  // eslint-disable-next-line react-native/no-inline-styles
                  index % 2 === 0 ? { marginRight: 20 } : {},
                ]}>
                  {renderCheckbox('amenities', item)}
                </View>
              ))}
            </View>
            {/* <TouchableOpacity style={styles.showMoreButton}>
              <Text style={styles.showMoreText}>Show more</Text>
            </TouchableOpacity> */}

            {/* Ratings */}
            {renderSectionTitle('Ratings')}
            {Object.keys(ratings).map(item => (
              <View key={item}>
                {renderCheckbox('ratings', item)}
              </View>
            ))}

            {/* Distance */}
            {renderSectionTitle('Distance')}
            {Object.keys(distance).map(item => (
              <View key={item}>
                {renderCheckbox('distance', item)}
              </View>
            ))}

            {/* Attractions */}
            {renderSectionTitle('Attractions')}
            {Object.keys(attractions).map(item => (
              <View key={item}>
                {renderCheckbox('attractions', item)}
              </View>
            ))}
          </ScrollView>

          {/* Footer buttons */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.resetButton} onPress={resetFilters}>
              <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
              <Text style={styles.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: height * 0.85,
    paddingBottom: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E3EAF6',
  },
  modalTitle: {
    fontFamily: Fonts.ManropeSemiBold,
    fontSize: Sizes._18,
    color: Colors.Black,
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 24,
    color: Colors.Black,
    lineHeight: 26,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontFamily: Fonts.ManropeMedium,
    fontSize: Sizes._16,
    color: '#757575',
    marginTop: 20,
    marginBottom: 12,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#DCDCDC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#3563E9',
    borderColor: '#3563E9',
  },
  checkMark: {
    width: 12,
    height: 8,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: 'white',
    transform: [{ rotate: '-45deg' }],
    marginTop: -2,
  },
  checkboxLabel: {
    fontFamily: Fonts.ManropeSemiBold,
    fontSize: Sizes._14,
    fontWeight: '700',
    color: '#596780',
    flex: 1,
  },
  countLabel: {
    fontFamily: Fonts.ManropeRegular,
    fontSize: Sizes._14,
    color: '#9E9E9E',
    marginLeft: 4,
  },
  priceTypeContainer: {
    marginBottom: 10,
  },
  sliderContainer: {
    marginVertical: 10,
  },
  priceTagContainer: {
    alignItems: 'center',
    position: 'relative',
    marginBottom: -10,
    zIndex: 1,
  },
  priceTag: {
    backgroundColor: '#FFA726',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    position: 'absolute',
    top: -24,
  },
  priceTagText: {
    color: 'white',
    fontFamily: Fonts.ManropeSemiBold,
    fontSize: Sizes._14,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  priceRangeTextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -10,
  },
  minPriceText: {
    fontFamily: Fonts.ManropeRegular,
    fontSize: Sizes._12,
    color: '#757575',
  },
  maxPriceText: {
    fontFamily: Fonts.ManropeMedium,
    fontSize: Sizes._12,
    color: Colors.Black,
  },
  amenitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  amenityItem: {
    width: '45%',
  },
  showMoreButton: {
    marginTop: 5,
    marginBottom: 10,
  },
  showMoreText: {
    fontFamily: Fonts.ManropeRegular,
    fontSize: Sizes._12,
    color: Colors.Blue,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E3EAF6',
  },
  resetButton: {
    flex: 1,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E3EAF6',
    borderRadius: 12,
    marginRight: 10,
  },
  resetButtonText: {
    fontFamily: Fonts.ManropeSemiBold,
    fontSize: Sizes._16,
    color: Colors.Black,
  },
  applyButton: {
    flex: 1,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#3563E9',
    borderRadius: 12,
    marginLeft: 10,
  },
  applyButtonText: {
    fontFamily: Fonts.ManropeSemiBold,
    fontSize: Sizes._16,
    color: 'white',
  },
});

export default FilterModal;
