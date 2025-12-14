import React from 'react';
import {ImageBackground, ScrollView, StyleSheet, Text, View} from 'react-native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {RootTabParamList} from '../navigator/TabNavigator';
import HomeScreenHeader from '../components/HomeScreenHeader';
import CategoryTabs from '../components/CategoryTabs';
import { Images } from '../assets/images';


type HomeScreenNavigationProp = BottomTabNavigationProp<
  RootTabParamList,
  'Home'
>;

const HomeScreen = ({navigation}: {navigation: HomeScreenNavigationProp}) => {
  return (
    <View style={styles.container}>
      <Text>Holiday Homes</Text>
    </View>
    // <ScrollView>
    //   <ImageBackground
    //     source={Images.Frame}
    //     style={styles.topSection}
    //     resizeMode="cover"
    //   >
    //   <HomeScreenHeader
    //     location="Bali, Indonesia"
    //     userImage="https://randomuser.me/api/portraits/men/32.jpg"
    //     onLocationPress={() => {
    //       console.log('Location box pressed');
    //       // navigate to location picker or modal
    //     }}
    //     onProfilePress={() => {
    //       console.log('Profile pressed');
    //       // navigate to profile screen
    //     }}
    //   />
    //     <CategoryTabs onSelect={(category) => console.log(category)} />
    //   </ImageBackground>
    //   {/* other components go here */}
    // </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  // container: {
  //   flex: 1,
  //   backgroundColor: '#F5F5F5',
  // },
  // topSection: {
  //   paddingBottom: 20,
  //   paddingTop: 10,
  //   paddingHorizontal: 16,
  // },
});

export default HomeScreen;
