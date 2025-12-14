import {createStackNavigator} from '@react-navigation/stack';
import {Routes} from './routes';
import * as screens from '../screens';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Icons} from '../assets/icons';
import {Image} from 'react-native';
import {Sizes} from '../utils/sizes';
import {Images} from '../assets/images';
import {Colors} from '../utils/colors';

const RootStack = createStackNavigator();
const Tab = createBottomTabNavigator();
const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={({route}) => ({
      tabBarIcon: ({focused, color, size}) => {
        let iconSource;

        switch (route.name) {
          case Routes.Home:
            iconSource = focused ? Images.car : Images.car;
            break;
          case Routes.HomeStayHome:
            iconSource = focused ? Images.home : Images.home;
            break;
          // case Routes.Home:
          //   iconSource = focused ? Icons.arrowLeft : Icons.arrowLeft;
          //   break;
          // case Routes.Home:
          //   iconSource = focused ? Icons.arrowLeft : Icons.arrowLeft;
          //   break;

          default:
            iconSource = Icons.arrowLeft; // Fallback icon
        }

        return (
          <Image
            source={iconSource}
            resizeMode="contain"
            style={{
              height: Sizes._32,
              width: Sizes._32,
              tintColor: focused ? Colors.Blue : 'gray',
            }}
          />
        );
      },
      tabBarLabel: () => null, // Hide the tab title
      tabBarActiveTintColor: Colors.Blue,
      tabBarInactiveTintColor: 'gray',
      headerShown: false, // Hide the header for tab screens
    })}>
    <Tab.Screen name={Routes.Home} component={screens.Home} />
    <Tab.Screen name={Routes.HomeStayHome} component={screens.HomeStayHome} />
    {/* <Tab.Screen
        name={Routes.Home}
        component={screens.Home}
      />
       <Tab.Screen
        name={Routes.Home}
        component={screens.Home}
      />
       <Tab.Screen
        name={Routes.Home}
        component={screens.Home}
      />
      */}
  </Tab.Navigator>
);

const RootNavigator = () => (
  <NavigationContainer>
    <RootStack.Navigator screenOptions={{headerShown: false}}>
      <RootStack.Screen
        name={Routes.OnboardingScreens}
        component={screens.OnboardingScreens}
      />
      <RootStack.Screen
        name="Tabs"
        component={TabNavigator}
        options={{headerShown: false}} // Hide header for tab navigator screen
      />

      <RootStack.Screen name={Routes.Home} component={screens.Home} />
      <RootStack.Screen name={Routes.Cars} component={screens.Cars} />
      <RootStack.Screen
        name={Routes.CarDetails}
        component={screens.CarDetails}
      />
      <RootStack.Screen
        name={Routes.SuccessPage}
        component={screens.SuccessPage}
      />
      <RootStack.Screen name={Routes.HomeStays} component={screens.HomeStays} />
      <RootStack.Screen
        name={Routes.HotelDetails}
        component={screens.HotelDetails}
      />
    </RootStack.Navigator>
  </NavigationContainer>
);

export default RootNavigator;
