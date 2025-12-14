import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

interface TopNavBarProps {
  title: string;
  onBack: () => void;
  onLayoutToggle?: () => void;
  isGridView?: boolean;
}

const TopNavBar: React.FC<TopNavBarProps> = ({ title, onBack, onLayoutToggle, isGridView }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack}>
        <Icon name="arrow-left" size={22} color="#333" />
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
      {onLayoutToggle ? (
        <TouchableOpacity onPress={onLayoutToggle}>
          <Icon
            name={isGridView ? 'grid' : 'list'}
            size={22}
            color="#00C853"
          />
        </TouchableOpacity>
      ) : (
        <View style={{ width: 22 }} /> // Placeholder to balance layout
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
});

export default TopNavBar;
