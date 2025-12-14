import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const categories = ['Cars', 'Buses', 'Homestays'];

type Props = {
  onSelect: (category: string) => void;
};

const CategoryTabs: React.FC<Props> = ({ onSelect }) => {
  const [active, setActive] = useState('Cars');

  const handlePress = (category: string) => {
    setActive(category);
    onSelect(category);
  };

  return (
    <View style={styles.container}>
      {categories.map((category) => (
        <TouchableOpacity
          key={category}
          onPress={() => handlePress(category)}
          style={[
            styles.tab,
            active === category && styles.activeTab,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              active === category && styles.activeText,
            ]}
          >
            {category}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 20,
    justifyContent: 'space-between',
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#888',
    marginHorizontal: 5,
  },
  activeTab: {
    backgroundColor: '#333',
    borderColor: '#333',
  },
  tabText: {
    fontSize: 16,
    color: '#444',
    fontWeight: '500',
  },
  activeText: {
    color: '#fff',
  },
});

export default CategoryTabs;
