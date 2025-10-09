

import LoginScreen from '@/features/Auth/Login/screen/LoginScreen';
import OtpScreen from '@/features/Auth/otp/screen/OtpScreen';
import SignupScreen from '@/features/Auth/Signup/screen/Signup';
import HomeScreen from '@/features/Home/Maintab/screen/HomeScreen';
import ProfileScreen from '@/features/ProfileScreen/screen/ProfileScreen';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';



const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Profile">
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
      </Stack.Navigator>
    </NavigationContainer>
  );
}

