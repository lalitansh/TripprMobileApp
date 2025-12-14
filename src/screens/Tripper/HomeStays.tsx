import React, {useEffect, useState} from 'react';
import {Image, ScrollView, Text, TouchableOpacity, View} from 'react-native';
import CarCard from '../../components/Tripper/CarCard';
import {globalStyles} from '../../utils/globalStyles';
import {Sizes} from '../../utils/sizes';
import {Icons} from '../../assets/icons';
import {Fonts} from '../../assets/fonts';
import {Colors} from '../../utils/colors';
import HomestayCard from '../../components/Tripper/HomestayCard';
import { activeBaseURL, googleMapApiKey, olaApi } from '../../constants/apiConstant';

const HomeStays = ({route}) => {
  const {
    passenger,
    pickUpLocation,
    dropLocation,
    startDate,
    navigation,
    startDateEnd,
  } = route?.params;
  console.log('is Cooming', 'cehhhhh mmemem', dropLocation);
  // let passenger = 9
  const [vehicles, setVehicles] = useState([] as any);

  const calculateDaysBetween = (startDate: any, endDate: any) => {
    const start = new Date(startDate) as any;
    const end = new Date(endDate) as any;
    const diffInDays = Math.round((end - start) / (1000 * 60 * 60 * 24));

    return diffInDays;
  };

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await fetch(
          `${activeBaseURL}properties?location=${pickUpLocation}&numberOfDays=${calculateDaysBetween(
            startDate,
            startDateEnd,
          )}`,
        );
        const data = await response.json();
        // if (data.success) {
        //     setVehicles(data.res);
        // } else {
        //     console.error('Failed to fetch vehicles');
        // }
        console.log('data.resonse', data?.res);
        if (data.success) {
          // Enrich each property with attractions
          const enrichedProperties = await Promise.all(
            data.res.map(async (property: any) => {
              if (property.latitude && property.longitude) {
                try {
                  const attractionsResponse = await fetch(
                    `${olaApi.places}nearbysearch?layers=venue&types=tourist_attraction&location=${property.latitude},${property.longitude}&api_key=${googleMapApiKey}`,
                  );
                  const attractionsResponseC = await fetch(
                    `${olaApi.places}nearbysearch?layers=venue&types=cafe&location=${property.latitude},${property.longitude}&api_key=${googleMapApiKey}`,
                  );
                  const attractionsData = await attractionsResponse.json();
                  const attractionsDataC = await attractionsResponseC.json();
                  return {
                    ...property,
                    attractions: attractionsData,
                    cafe: attractionsDataC,
                  };
                } catch (attractionError) {
                  console.error(
                    `Error fetching attractions for property ID ${property.id}:`,
                    attractionError,
                  );
                  return {
                    ...property,
                    attractions: [],
                    cafe: [],
                  };
                }
              } else {
                return {
                  ...property,
                  attractions: [],
                  cafe: [],
                };
              }
            }),
          );

          // setFinalData(enrichedProperties); // Set the final data
          setVehicles(enrichedProperties);
          console.log(
            'enrichedPropertiesenrichedProperties',
            enrichedProperties,
          );
        } else {
          console.error('Failed to fetch properties');
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchVehicles();
  }, []);

  console.log('check the homee', vehicles);

  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <View
        style={[
          globalStyles.flexRow,
          {paddingTop: 10, marginTop: Sizes._30, paddingHorizontal: 10},
        ]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={Icons.arrowLeft}
            resizeMode="contain"
            style={{height: Sizes._32, width: Sizes._32}}
          />
        </TouchableOpacity>
        <Text
          style={{
            fontFamily: Fonts.ManropeSemiBold,
            fontSize: Sizes._20,
            color: Colors.Black,
            marginLeft: Sizes._10,
            lineHeight: 32,
          }}>
          Home Stays
        </Text>
      </View>

      <ScrollView>
        {vehicles.map(car => (
          <HomestayCard
            key={1}
            car={car}
            navigation={navigation}
            pickUpLocation={pickUpLocation}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default HomeStays;
