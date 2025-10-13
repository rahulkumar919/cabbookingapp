

import LoginScreen from '@/features/Auth/Login/screen/LoginScreen';
import OtpScreen from '@/features/Auth/otp/screen/OtpScreen';
import SignupScreen from '@/features/Auth/Signup/screen/Signup';
import AirportTransferBuyScreen from '@/features/BuyDetails.tsx/screens/AirportTransferBuyScreen';
import LocalTripBuyScreen from '@/features/BuyDetails.tsx/screens/LocalTripBuyScreen';
import OneWayBuyTripScreen from '@/features/BuyDetails.tsx/screens/OneWayBuyTripScreen';
import RoundTripBuyScreen from '@/features/BuyDetails.tsx/screens/RoundtripbuyScreen';



import HomeScreen from '@/features/Home/Maintab/screen/HomeScreen';
import ProfileScreen from '@/features/ProfileScreen/screen/ProfileScreen';
import AirportTransferTripScreen from '@/features/TripDetails/screen/AirportTransferTrip';
import LocalRentalTripScreen from '@/features/TripDetails/screen/LocalTripDetail';

import OneWayTripScreen from '@/features/TripDetails/screen/OneWayTrip';
import RoundTripScreen from '@/features/TripDetails/screen/RoundTripDetail';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';



const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
  name="Login" 
  component={LoginScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="Home" 
  component={HomeScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="Signup" 
  component={SignupScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="Otp" 
  component={OtpScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="Profile" 
  component={ProfileScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="RoundTrip" 
  component={RoundTripScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="AirportTransferTrip" 
  component={AirportTransferTripScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="LocalRentalTrip" 
  component={LocalRentalTripScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="OneWayTrip" 
  component={OneWayTripScreen} 
  options={{ headerShown: false }} 
/>

<Stack.Screen 
  name="RoundTripBuyScreen" 
  component={RoundTripBuyScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="OneWayBuyTripScreen" 
  component={OneWayBuyTripScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="AirportTransferBuyScreen" 
  component={AirportTransferBuyScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="LocalTripBuyScreen" 
  component={LocalTripBuyScreen} 
  options={{ headerShown: false }} 
/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

