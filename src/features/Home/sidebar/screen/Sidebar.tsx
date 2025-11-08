import { useAuthStore } from "@/shared/store/useAuthStore";
import { scaleFont, scaleHeight, scaleWidth } from "@/shared/theme/scaling.constant";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { FlatList, Linking, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import LogOutButton from "../../Maintab/utils/LogoutButton";
import customColors from "@/shared/theme/style.constant";

const menuItems = [
  { title: "Home", route: "Home" },
  { title: "Profile", route: "Profile" },
  { title: "Your Trips", route: "MyTrip" },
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
  const [showContactModal, setShowContactModal] = useState(false);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const handleNavigate = (route: string) => {
    if (route === "ContactUs") {
      setShowContactModal(true);
      return;
    }
    onClose();
    setTimeout(() => {
      navigation.navigate(route);
    }, 200);
  };

  const handleCall = () => {
    Linking.openURL("tel:+919354864420");
  };

  const handleMail = () => {
    Linking.openURL("mailto:support@taxibazar.com");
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
            <Text style={styles.userName}>{user?.name || "Guest User"}</Text>
            <Text style={styles.userEmail}>{user?.email || "No email provided"}</Text>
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

      {/* Contact Us Modal */}
      <Modal
        transparent
        visible={showContactModal}
        animationType="fade"
        onRequestClose={() => setShowContactModal(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Contact Us</Text>
              <TouchableOpacity onPress={() => setShowContactModal(false)}>
                <Text style={styles.closeButton}>×</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalContent}>
              <TouchableOpacity onPress={handleCall}>
                <Text style={styles.contactText}>📞 +91-9354864420</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleMail}>
                <Text style={styles.contactText}>✉️ support@taxibazar.com</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    backgroundColor: customColors.main,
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
  // Modal styles
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderRadius: scaleWidth(12),
    width: "80%",
    paddingVertical: scaleHeight(20),
    paddingHorizontal: scaleWidth(20),
    elevation: 5,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingBottom: scaleHeight(10),
  },
  modalTitle: {
    fontSize: scaleFont(20),
    fontWeight: "600",
    color: "#000",
  },
  closeButton: {
    fontSize: scaleFont(24),
    color: "#000",
  },
  modalContent: {
    marginTop: scaleHeight(15),
  },
  contactText: {
    fontSize: scaleFont(18),
    color: customColors.gray700,
    marginVertical: scaleHeight(8),
  },
});
