import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onFilterPress?: () => void;
  placeholder?: string;
	editable?: boolean;
	ref?: any;
}

const SearchBar: React.FC<SearchBarProps> = ({
	ref,
  value,
  onChangeText,
  onFilterPress,
  placeholder = 'Search',
	editable = true,
}) => {
  return (
    <View style={styles.container}>
			<View style={styles.searchInputBox}>
				<Icon name="search" size={18} color="#BDBDBD" style={styles.icon} />
				<TextInput
					ref={ref}
					value={value}
					onChangeText={onChangeText}
					placeholder={placeholder}
					style={styles.input}
					placeholderTextColor="#BDBDBD"
					editable={editable}
				/>
				{/* <TouchableOpacity onPress={onFilterPress}>
					<Icon name="sliders" size={18} color="#1AB65C" />
				</TouchableOpacity> */}
			</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
		paddingHorizontal: 16,
		marginVertical: 16,
	},
	searchInputBox: {
		height: 45,
		paddingHorizontal: 16,
		borderRadius: 12,
		alignItems: 'center',
		backgroundColor: '#F5F5F5',
		flexDirection: 'row',
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
  },
});

export default SearchBar;
