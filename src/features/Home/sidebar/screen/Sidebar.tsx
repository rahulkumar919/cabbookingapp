// src/features/Home/sidebar/screen/DrawerMenu.tsx
import { useAuthStore } from "@/shared/store/useAuthStore";
import { scaleFont, scaleHeight, scaleWidth } from "@/shared/theme/scaling.constant";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import LogOutButton from "../../Maintab/utils/LogoutButton";

const menuItems = [
  { title: "Home", route: "Home" },
  { title: "Profile", route: "Profile" },
  { title: "Your Trips", route: "MyTrip" },
  { title: "Trip Planner", route: "TripPlanner" },
  { title: "FAQ", route: "FAQ" },
  { title: "Refer and Earn", route: "ReferAndEarn" },
  { title: "Privacy Policy", route: "PrivacyPolicy" },
  { title: "Refund Policy", route: "RefundPolicy" },
  { title: "Terms of Use", route: "TermsAndCondition" },
  { title: "Contact Us", route: "ContactUs" },
];

export default function DrawerMenu({ onClose }: { onClose: () => void }) {
  const navigation = useNavigation<any>();
  const { user, refreshUser, isLoading } = useAuthStore();

  // Refresh user every time drawer opens
  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const handleNavigate = (route: string) => {
    onClose();
    setTimeout(() => {
      navigation.navigate(route);
    }, 200);
  };

  return (
    <View style={styles.drawerContainer}>
      {/* Header */}
      <View style={styles.header}>
        {isLoading ? (
          <>
            <Text style={styles.userName}>Loading...</Text>
            <Text style={styles.userEmail}>Please wait</Text>
          </>
        ) : (
          <>
            <Text style={styles.userName}>
              {user?.name || "Guest User"}
            </Text>
            <Text style={styles.userEmail}>
              {user?.email || "No email provided"}
            </Text>
          </>
        )}
      </View>

      {/* Menu List */}
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.title}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => handleNavigate(item.route)} activeOpacity={0.7}>
            <View style={{ marginTop: index === 0 ? scaleHeight(20) : 0 }}>
              <View
                style={[
                  styles.menuItem,
                  { backgroundColor: index % 2 === 0 ? "#f0f0f0" : "#fff" },
                ]}
              >
                <Text style={styles.menuText}>{item.title}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListFooterComponent={() => (
          <View style={styles.logoutWrapper}>
            <LogOutButton />
          </View>
        )}
        contentContainerStyle={{ paddingBottom: scaleHeight(20) }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    backgroundColor: "#fdb813",
    paddingVertical: scaleHeight(30),
    paddingHorizontal: scaleWidth(20),
    justifyContent: "center",
  },
  userName: {
    fontSize: scaleFont(22),
    fontWeight: "600",
    color: "#000",
  },
  userEmail: {
    fontSize: scaleFont(16),
    marginTop: scaleHeight(5),
    color: "#000",
    opacity: 0.8,
  },
  menuItem: {
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(20),
  },
  menuText: {
    fontSize: scaleFont(16),
    color: "#000",
  },
  logoutWrapper: {
    marginTop: scaleHeight(10),
    paddingHorizontal: scaleWidth(20),
  },
});