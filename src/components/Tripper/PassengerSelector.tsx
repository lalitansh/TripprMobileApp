import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Fonts } from '../../assets/fonts';

const PassengerSelector = ({ adults, setAdults, children, setChildren, pets, setPets,selectedTab }) => {
  const handleIncrement = (setter, value) => setter(value + 1);
  const handleDecrement = (setter, value) => setter(Math.max(0, value - 1));

  return (
    <View style={styles.passengerContainer}>
      <Text style={styles.passengerTitle}>{selectedTab !== 'HomeStays' ? 'Passengers':'Guest'}</Text>
      <View style={styles.passengerRow}>
        <View style={styles.passengerItem}>
          <Text style={styles.label}>Adult (16+ yrs)</Text>
          <View style={styles.counter}>
            <TouchableOpacity
              onPress={() => handleDecrement(setAdults, adults)}
              style={[styles.counterButton, adults === 0 && styles.disabledButton]}
              disabled={adults === 0}
            >
              <Text style={styles.counterText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.counterValue}>{adults}</Text>
            <TouchableOpacity onPress={() => handleIncrement(setAdults, adults)} style={styles.counterButton}>
              <Text style={styles.counterText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.passengerItem}>
          <Text style={styles.label}>Children (2-15 yrs)</Text>
          <View style={styles.counter}>
            <TouchableOpacity
              onPress={() => handleDecrement(setChildren, children)}
              style={[styles.counterButton, children === 0 && styles.disabledButton]}
              disabled={children === 0}
            >
              <Text style={styles.counterText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.counterValue}>{children}</Text>
            <TouchableOpacity onPress={() => handleIncrement(setChildren, children)} style={styles.counterButton}>
              <Text style={styles.counterText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.passengerItem}>
          <Text style={styles.label}>Pets</Text>
          <View style={styles.counter}>
            <TouchableOpacity
              onPress={() => handleDecrement(setPets, pets)}
              style={[styles.counterButton, pets === 0 && styles.disabledButton]}
              disabled={pets === 0}
            >
              <Text style={styles.counterText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.counterValue}>{pets}</Text>
            <TouchableOpacity onPress={() => handleIncrement(setPets, pets)} style={styles.counterButton}>
              <Text style={styles.counterText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  passengerContainer: {
    width: '100%',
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
  passengerTitle: {
    color: '#666',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 15,
    fontFamily: Fonts.ManropeRegular
  },
  passengerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  passengerItem: {
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    marginBottom: 10,
    color: '#666',
    textAlign:'center',
    fontFamily: Fonts.ManropeRegular
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  counterButton: {
    backgroundColor: '#ddd',
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  disabledButton: {
    backgroundColor: '#eee',
  },
  counterText: {
    fontSize: 16,
    color: '#666',
    fontFamily: Fonts.ManropeRegular
  },
  counterValue: {
    marginHorizontal: 10,
    fontSize: 16,
  },
});

export default PassengerSelector;
