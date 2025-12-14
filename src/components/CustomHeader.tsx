import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, Platform } from 'react-native';
import { getStatusBarHeight } from 'react-native-status-bar-height';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigator/StackNavigator';
import { Icons } from '../assets/icons';
// import Icons from '../../src/assets/icons';

type CustomHeaderProps = {
  title?: string;
  navigation: StackNavigationProp<RootStackParamList, any>;
  showBackButton?: boolean; // Optional prop to show/hide back button
  onFilter?: () => void;
  onEdit?: () => void;
  customStyles?: object;
  iconStyle?:object;
};

const CustomHeader: React.FC<CustomHeaderProps> = ({
  title,
  navigation,
  showBackButton = true,
  onFilter,
  onEdit,
  customStyles,
  iconStyle,
}) => {


  return (
    <View style={[styles.headerContainer, customStyles]}>
      <View style={styles.leftContainer}>
        {showBackButton && (
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={require('../../assets/icons/arrowLeft.png')} style={[styles.icon, iconStyle]} />
          </TouchableOpacity>
        )}
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.rightContainer}>
        {onFilter && (<TouchableOpacity onPress={onFilter}>
          <View style={styles.filterWrapper}>
            <Image source={Icons.filter} style={styles.filterIcon} />
          </View>
        </TouchableOpacity>)}
        {onEdit && (<TouchableOpacity onPress={onEdit}>
          <Image
            source={Icons.editPencil}
            resizeMode="contain"
            style={styles.editIcon}
          />
        </TouchableOpacity>)}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    // marginTop: Platform.OS === 'android' ? getStatusBarHeight() : undefined,
  },

  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
  },

  rightContainer: {
    // flexDirection: 'row',
    // alignItems: 'center',
    // columnGap: 16,
  },

  title: {
    fontSize: 20,
    color: '#4E4E4E',
    fontFamily: 'Urbanist-SemiBold',
  },

  icon: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    borderRadius: 50,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#1E293B',
    marginRight: 8,
    fontFamily: 'Urbanist-Regular',
  },
  filterWrapper: {
    height: 45,
    width: 45,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterIcon: {
    height: 45,
    width: 45,
    borderRadius: 12,
    resizeMode: 'contain',
  },
  editIcon: {
    height: 28,
    width: 28,
  },
});

export default CustomHeader;
