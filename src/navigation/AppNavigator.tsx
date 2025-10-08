import OtpScreen from '../screens/OtpScreen';
import SignupScreen from '../screens/Signup';
import HomeScreen from '../screens/HomeScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '@/screens/LoginScreen';
import ProfileScreen from '@/screens/ProfileScreen';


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

