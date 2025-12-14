import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { capitalizeFirstLetter } from './../../utils/validations';

export interface TagFilterProps {
  label: string;
  isActive: boolean;
  onPress: () => void;
}

const TagFilter: React.FC<TagFilterProps> = ({ label, isActive, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.tag, isActive ? styles.active : styles.inactive]}
      onPress={onPress}
    >
      <Text style={[styles.label, isActive ? styles.activeLabel : styles.inactiveLabel]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 2,
  },
  active: {
    backgroundColor: '#1AB65C',
    borderColor: '#1AB65C',
  },
  inactive: {
    backgroundColor: '#fff',
    borderColor: '#1AB65C',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  activeLabel: {
    color: '#fff',
  },
  inactiveLabel: {
    color: '#1AB65C',
  },
});

export default TagFilter;
