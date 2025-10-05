import OtpScreen from '@/screens/Auth/screens/OtpScreen';
import SignupScreen from '@/screens/Auth/screens/Signup';
import HomeScreen from '@/screens/Home/HomeScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';


const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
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
      </Stack.Navigator>
    </NavigationContainer>
  );
}