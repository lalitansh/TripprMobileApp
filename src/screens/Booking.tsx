import React from 'react';
import { StyleSheet, Text, View} from 'react-native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {RootTabParamList} from '../navigator/TabNavigator';



type HomeScreenNavigationProp = BottomTabNavigationProp<
  RootTabParamList,
  'Booking'
>;

const Booking = ({navigation}: {navigation: HomeScreenNavigationProp}) => {
  return (
    <View style={styles.container}>
      <Text>Booking Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center'},
});

export default Booking;
