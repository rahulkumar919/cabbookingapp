import React, { useState } from "react";
import { Feather } from "@expo/vector-icons";
import {
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator,
} from "react-native";
import otppage from "@/assets/images/joincablogin.jpeg";

import { scaleFont, scaleHeight, scaleWidth } from "@/shared/theme/scaling.constant";
import SafeAreaWrapper from "@/components/SafeAreaWrapper";
import { useNavigation, useRoute, RouteProp, NavigationProp } from "@react-navigation/native";
import { verifyOtp } from "@/services/auth/otpverify";
import { useAuthStore } from "@/shared/store/useAuthStore";
import customColors from "@/shared/theme/style.constant";
import ThemedText from "@/components/themed/ThemedText";
import ThemedView from "@/components/themed/ThemedView";

export default function OtpScreen() {
  const navigation = useNavigation<NavigationProp<any>>();
  const route = useRoute<RouteProp<{ params: { phoneNumber: string } }, "params">>();
  const { phoneNumber } = route.params;

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
const { fcmToken, login } = useAuthStore();
// Use login() instead of setToken()

const handleVerifyOtp = async () => {
  if (!otp || otp.length < 4) {
    Alert.alert("Invalid OTP", "Please enter a valid OTP.");
    return;
  }

  console.log("📤 Sending verify OTP request:", { phoneNumber, otp });
  setLoading(true);

  try {
    const response = await verifyOtp({ phoneNumber, otp });
    const { token, user, newUser } = response.data || {};

    console.log("✅ OTP Verified:", response.data);

    if (newUser) {
      // 🆕 New user — no token yet
      Alert.alert("Almost done!", "Please complete your registration.");
      navigation.navigate("Signup", { phoneNumber: user?.phoneNumber || phoneNumber,
            fcmToken: fcmToken || "" 
       });
      return;
    }

    if (token) {
      // 👤 Existing user — token available
      await login(token);
      console.log("✅ Existing user logged in with token:", token);

      navigation.reset({
        index: 0,
        routes: [{ name: "Home" }],
      });
      return;
    }

    Alert.alert("Error", "Unexpected response from server.");
  } catch (error: any) {
    console.error("❌ OTP Verification Error:", error.response?.data || error.message);
    Alert.alert("Error", error.message || "Failed to verify OTP.");
  } finally {
    setLoading(false);
  }
};



  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <ImageBackground source={otppage} style={styles.background} resizeMode="cover">
        <ThemedView style={styles.container}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Back Arrow */}
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Feather name="arrow-left-circle" size={scaleFont(30)} color="#000000" />
            </TouchableOpacity>

            {/* Top Section */}
            <View style={styles.topContent}>
              <ThemedText style={styles.title}>Dear User</ThemedText>
              <ThemedText style={styles.subtitle}>
                Enter the OTP sent to{" "}
                <ThemedText style={{ fontWeight: "600" }}>{phoneNumber}</ThemedText>
              </ThemedText>
            </View>

            {/* OTP Input */}
            <View style={styles.otpContainer}>
              <ThemedText style={styles.otpLabel}>OTP</ThemedText>
              <TextInput
                style={styles.otpInput}
                placeholder="Enter OTP"
                value={otp}
                onChangeText={setOtp}
                keyboardType="numeric"
                maxLength={6}
                placeholderTextColor="#999"
              />
            </View>

            {/* Submit Button */}
            <TouchableOpacity style={styles.loginButton} onPress={handleVerifyOtp} disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#000" />
              ) : (
                <ThemedText style={styles.loginText}>Verify OTP</ThemedText>
              )}
            </TouchableOpacity>
          </ScrollView>
        </ThemedView>
      </ImageBackground>
    </SafeAreaWrapper>
  );
}

// styles remain unchanged
const styles = StyleSheet.create({
  background: { flex: 1, width: "100%", height: "100%" },
  container: { flex: 1, backgroundColor: "transparent" },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: scaleWidth(24),
    paddingTop: scaleHeight(60),
    paddingBottom: scaleHeight(40),
  },
  backButton: {
    position: "absolute",
    top: scaleHeight(40),
    left: scaleWidth(24),
    zIndex: 10,
  },
  topContent: {
    alignItems: "center",
    marginBottom: scaleHeight(50),
    marginTop: scaleHeight(40),
  },
  title: {
    fontFamily: "Roboto",
    fontWeight: "300",
    fontSize: scaleFont(42),
    color: "#1F1F1F",
    textAlign: "center",
  },
  subtitle: {
    fontFamily: "Roboto",
    fontWeight: "100",
    fontSize: scaleFont(18),
    color: "#595353",
    textAlign: "center",
    marginTop: scaleHeight(8),
  },
  otpContainer: {
    width: "100%",
    alignItems: "flex-start",
    marginTop: scaleHeight(20),
  },
  otpLabel: {
    fontFamily: "Roboto",
    fontWeight: "400",
    fontSize: scaleFont(16),
    color: "#1F1F1F",
    marginBottom: scaleHeight(12),
  },
  otpInput: {
    width: "100%",
    borderBottomWidth: 1.5,
    borderBottomColor: "#ccc",
    fontFamily: "Roboto",
    fontWeight: "300",
    fontSize: scaleFont(18),
    paddingVertical: scaleHeight(10),
    color: "#1F1F1F",
  },
  loginButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: customColors.main,
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(12),
    alignSelf: "center",
    marginTop: scaleHeight(40),
    width: "70%",
  },
  loginText: {
    color: "#000",
    fontSize: scaleFont(18),
    fontWeight: "500",
  },
});