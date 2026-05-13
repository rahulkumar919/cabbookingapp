import React, { useEffect, useRef } from "react";
import { NavigationContainer, useNavigationContainerRef } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { useAuthStore } from "@/shared/store/useAuthStore";

// AUTH SCREENS
import LoginScreen from "@/features/Auth/Login/screen/LoginScreen";
import SignupScreen from "@/features/Auth/Signup/screen/Signup";
import OtpScreen from "@/features/Auth/otp/screen/OtpScreen";

// HOME SCREENS
import HomeScreen from "@/features/Home/Maintab/screen/HomeScreen";
import ContactUsScreen from "@/features/Home/sidebar/screen/Contactus";
import FAQScreen from "@/features/Home/sidebar/screen/FAQ";
import MyTripScreen from "@/features/Home/sidebar/screen/MyTrips";
import PrivacyPolicyScreen from "@/features/Home/sidebar/screen/PrivacyPolicy";
import ReferAndEarnScreen from "@/features/Home/sidebar/screen/ReferandEarn";
import RefundPolicyScreen from "@/features/Home/sidebar/screen/RefundPolicy";
import TermsAndConditionScreen from "@/features/Home/sidebar/screen/TermsandCondition";
import TripPlannerScreen from "@/features/Home/sidebar/screen/TripPlanner";
import ProfileScreen from "@/features/ProfileScreen/screen/ProfileScreen";

// TRIP SCREENS
import AirportTransferTripScreen from "@/features/TripDetails/screen/AirportTransferTrip";
import LocalRentalTripScreen from "@/features/TripDetails/screen/LocalTripDetail";
import OneWayTripScreen from "@/features/TripDetails/screen/OneWayTrip";
import RoundTripScreen from "@/features/TripDetails/screen/RoundTripDetail";

// BUY SCREENS
import AirportTransferBuyScreen from "@/features/BuyDetails.tsx/screens/AirportTransferBuyScreen";
import LocalTripBuyScreen from "@/features/BuyDetails.tsx/screens/LocalTripBuyScreen";
import OneWayBuyTripScreen from "@/features/BuyDetails.tsx/screens/OneWayBuyTripScreen";
import RoundTripBuyScreen from "@/features/BuyDetails.tsx/screens/RoundtripbuyScreen";
import RazorpayWebViewScreen from "@/components/RazorPayWebViewScreen";

const Stack = createStackNavigator();

export default function AppNavigator() {
  const navigationRef = useNavigationContainerRef();
  const token = useAuthStore((state) => state.token);
  const isMounted = useRef(false);

  useEffect(() => {
    const unsubscribe = useAuthStore.subscribe(
      (state) => state.token, // ✅ only listen to token
      (token, prevToken) => {
        if (!isMounted.current || !navigationRef.isReady()) return;

        if (!token) {
          console.log("🔒 No token — navigating to LoginScreen");
          navigationRef.navigate("Login");
        } else if (token !== prevToken) {
          console.log("🔓 Token found — navigating to HomeScreen");
          navigationRef.navigate("Home");
        }
      }
    );

    isMounted.current = true;
    return () => {
      unsubscribe();
      isMounted.current = false;
    };
  }, [navigationRef]);


  useEffect(() => {
    if (!navigationRef.isReady()) return;

    if (token) {
      console.log("🔓 Authenticated — navigating to Home");
      navigationRef.reset({
        index: 0,
        routes: [{ name: "Home" }],
      });
    } else {
      console.log("🔒 Not authenticated — navigating to Login");
      navigationRef.reset({
        index: 0,
        routes: [{ name: "Login" }],
      });
    }
  }, [token, navigationRef]);


  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator initialRouteName="Login">
        {/* /////// Auth /////// */}
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Otp" component={OtpScreen} options={{ headerShown: false }} />


        <Stack.Screen
          name="RazorpayWebViewScreen"
          component={RazorpayWebViewScreen}
          options={{ headerShown: true, title: 'Payment' }}
        />

        {/* /////// Home /////// */}
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="RoundTrip" component={RoundTripScreen} options={{ headerShown: false }} />
        <Stack.Screen name="AirportTransferTrip" component={AirportTransferTripScreen} options={{ headerShown: false }} />
        <Stack.Screen name="LocalRentalTrip" component={LocalRentalTripScreen} options={{ headerShown: false }} />
        <Stack.Screen name="OneWayTrip" component={OneWayTripScreen} options={{ headerShown: false }} />

        {/* /////// Buy /////// */}
        <Stack.Screen name="RoundTripBuyScreen" component={RoundTripBuyScreen} options={{ headerShown: false }} />
        <Stack.Screen name="OneWayBuyTripScreen" component={OneWayBuyTripScreen} options={{ headerShown: false }} />
        <Stack.Screen name="AirportTransferBuyScreen" component={AirportTransferBuyScreen} options={{ headerShown: false }} />
        <Stack.Screen name="LocalTripBuyScreen" component={LocalTripBuyScreen} options={{ headerShown: false }} />

        {/* /////// Sidebar /////// */}
        <Stack.Screen name="ContactUs" component={ContactUsScreen} options={{ headerShown: false }} />
        <Stack.Screen name="FAQ" component={FAQScreen} options={{ headerShown: false }} />
        <Stack.Screen name="MyTrip" component={MyTripScreen} options={{ headerShown: false }} />
        <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ReferAndEarn" component={ReferAndEarnScreen} options={{ headerShown: false }} />
        <Stack.Screen name="RefundPolicy" component={RefundPolicyScreen} options={{ headerShown: false }} />
        <Stack.Screen name="TermsAndCondition" component={TermsAndConditionScreen} options={{ headerShown: false }} />
        <Stack.Screen name="TripPlanner" component={TripPlannerScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
