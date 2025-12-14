import React from 'react';
import {Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

interface Props {
  text: string;
  onRemove: () => void;
  onSelect: () => void;
}

const SearchHistoryItem: React.FC<Props> = ({ text, onRemove, onSelect }) => {
  return (
    <TouchableOpacity onPress={onSelect} style={styles.container}>
      <Text style={styles.text}>{text}</Text>
      <TouchableOpacity onPress={onRemove}>
        <Icon style={styles.removeIcon} name="x" size={14} color="#757575" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // borderBottomColor: '#eee',
    // borderBottomWidth: 1,
  },
  text: {
    fontSize: 16,
    color: '#757575',
  },
  removeIcon: {
    padding: 4,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#757575',
    fontWeight: '700',
  },
});

export default SearchHistoryItem;
