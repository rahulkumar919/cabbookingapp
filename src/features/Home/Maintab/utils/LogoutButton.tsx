import React, { useState } from "react";
import { Alert, ActivityIndicator, StyleSheet, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import { scaleFont, scaleHeight, scaleWidth } from "@/shared/theme/scaling.constant";
import { logout } from "@/services/auth/logout"; // ✅ import your logout API service
import customColors from "@/shared/theme/style.constant";
import ThemedTouchable from "@/components/themed/TouchableOpacity";
import ThemedText from "@/components/themed/ThemedText";

interface LogOutButtonProps {
  text?: string;
  navigateTo?: string;
}

export default function LogOutButton({
  text = "Log out",
  navigateTo,
}: LogOutButtonProps) {
  const navigation = useNavigation<any>();
  const [loading, setLoading] = useState(false);

  const handlePress = async () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            try {
              setLoading(true);
              await logout(); // ✅ call backend + clear Zustand state
              setLoading(false);

              // ✅ Navigate to provided route or default Login screen
              navigation.reset({
                index: 0,
                routes: [{ name: navigateTo || "Login" }],
              });
            } catch (error: any) {
              setLoading(false);
              Alert.alert("Logout Failed", error.message || "Something went wrong");
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <ThemedTouchable
      style={[styles.button, loading && { opacity: 0.6 }]}
      onPress={handlePress}
      disabled={loading}
      activeOpacity={0.8}
    >
      <View style={styles.inner}>
        {loading ? (
          <ActivityIndicator color="#000" />
        ) : (
          <>
            <ThemedText style={styles.text}>{text}</ThemedText>
            <MaterialIcons
              name="exit-to-app"
              size={scaleFont(24)}
              color="#000"
              style={styles.icon}
            />
          </>
        )}
      </View>
    </ThemedTouchable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: customColors.main,
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(20),
    marginTop: scaleHeight(10),
  },
  inner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  text: {
    color: "#000",
    fontSize: scaleFont(16),
    fontWeight: "500",
    marginRight: scaleWidth(8),
  },
  icon: {
    marginTop: scaleHeight(2),
  },
});
