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

      </Stack.Navigator>
    </NavigationContainer>
  );
}