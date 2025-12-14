import Geolocation from '@react-native-community/geolocation';
import { googleMapApiKey, olaApi } from '../constants/apiConstant';
import axiosCall from '../network/api';

export function convertMetersToKm(meters) {
  return meters / 1000;
}

export const fetchDirections = async ({ airportLat, airportLong, dropLat, dropLong }) => {
  // validateEmail = (email: string): RegExpMatchArray | null
  try {
    const result = await axiosCall.post(
      `${olaApi.routing}directions?origin=${airportLat},${airportLong}&destination=${dropLat},${dropLong}&api_key=${googleMapApiKey}`,
    );

    return result;

  } catch (error) {
    return error;
  }
};

export const calculateDaysBetween = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffInDays = Math.round((end - start) / (1000 * 60 * 60 * 24));

  return diffInDays + 1;
};

export const validatePhoneNumber = number => {
    // Simple validation for Indian phone numbers
    const phoneRegex = /^[+]?[91]?[6-9]\d{9}$/;
    return phoneRegex.test(number);
};

// Convert camelCase to "Capital Case"
export const formatLabel = (key) =>
  key
    .replace(/([A-Z])/g, ' $1') // add space before capital letters
    .replace(/^./, str => str.toUpperCase()); // capitalize first letter


export const getDistance = (lat1, lon1, lat2, lon2) =>
{
  var R = 6371; // km
  var dLat = toRad(lat2 - lat1);
  var dLon = toRad(lon2 - lon1);
  var lat1 = toRad(lat1);
  var lat2 = toRad(lat2);

  var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  var d = R * c;
  return d;
};

// Converts numeric degrees to radians
export const toRad = (Value)=>
{
    return Value * Math.PI / 180;
};

export const getCurrentLocation = () => {
   Geolocation.getCurrentPosition(
      position => {
        const region = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        };

        // {"latitude": 26.3822058, "latitudeDelta": 0.0922, "longitude": 80.4129317, "longitudeDelta": 0.0421}
        console.log('Current region:', region);
        return region;
      },
      error => {
        console.log('Error getting location:', error);
      },
      {
        enableHighAccuracy: false,
        timeout: 30000,
        maximumAge: 1000,
      },
    );
  };
