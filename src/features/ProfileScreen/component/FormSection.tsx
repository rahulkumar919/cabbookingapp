import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";

import { scaleFont, scaleHeight, scaleWidth } from "@/shared/theme/scaling.constant";
import { Entypo, Feather, FontAwesome5 } from "@expo/vector-icons";
import { Icon } from "react-native-paper";
import LogOutButton from "@/features/Home/Maintab/utils/LogoutButton";
import ChangePasswordButton from "./ChangePassword";
import { useAuthStore } from "@/shared/store/useAuthStore";
import { updateProfile } from "@/services/user/updateprofile"; // Uses PUT + updateUserLocally
import { showError, showSuccess } from "@/shared/utils/toast.utils";
import customColors from "@/shared/theme/style.constant";
import ThemedText from "@/components/themed/ThemedText";
import ThemedView from "@/components/themed/ThemedView";

export default function FormSection() {
  const { user } = useAuthStore(); // Only read user
  const [editable, setEditable] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
  });

  if (!user) {
    return (
      <ThemedView style={styles.loadingView}>
        <ThemedText style={{ fontSize: scaleFont(16) }}>Loading profile...</ThemedText>
      </ThemedView>
    );
  }

  const handleEditToggle = async () => {
    if (editable) {
      // Save Mode
      try {
        setLoading(true);
        const updatedData = await updateProfile({
          name: formData.name,
          email: formData.email,
        });
showSuccess("updated")
        // No need to call setUser() — updateProfile already calls updateUserLocally()
        // Alert.alert("Success", updatedData.message || "Profile updated successfully!");
      } catch (error: any) {
        console.error("Profile update failed:", error);
        Alert.alert("Error", error.message || "Failed to update profile");
      } finally {
        setLoading(false);
        setEditable(false);
      }
    } else {
      // Edit Mode
      setEditable(true);
    }
  };

  return (
    <ThemedView style={styles.container}>
      {/* Edit / Save Button — always on top & clickable */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.editIcon}
        onPress={handleEditToggle}
        disabled={loading}
      >
        {editable ? (
          <Feather name="save" size={26} color={loading ? "#ccc" :customColors.main } />
        ) : (
          <Feather name="edit" size={26} color={customColors.main} />
        )}
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Full Name */}
        <View style={styles.inputWrapper}>
          <View style={styles.labelRow}>
            <ThemedText style={styles.label}>Name</ThemedText>
          </View>
          <TextInput
            value={formData.name}
            editable={editable}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            style={[styles.input, editable && styles.editableInput]}
            placeholder="Enter your name"
            placeholderTextColor="#999"
          />
        </View>

        {/* Email */}
        <View style={styles.inputWrapper}>
          <View style={styles.labelRow}>
            <ThemedText style={styles.label}>Email</ThemedText>
          </View>
          <TextInput
            value={formData.email}
            editable={editable}
            onChangeText={(text) => setFormData({ ...formData, email: text })}
            style={[styles.input, editable && styles.editableInput]}
            placeholder="Enter your email"
            placeholderTextColor="#999"
            keyboardType="email-address"
          />
        </View>

        {/* Mobile */}
        <View style={styles.inputWrapper}>
          <View style={styles.labelRow}>
            <ThemedText style={styles.label}>Mobile</ThemedText>
          </View>
          <TextInput
            value={formData.phoneNumber}
            editable={false} // Mobile is locked
            style={styles.input}
            placeholderTextColor="#999"
            keyboardType="phone-pad"
          />
        </View>

        {/* Change Password */}
        <View>
          <ChangePasswordButton navigateTo="" />
        </View>

        {/* Contact Info */}
        <View style={styles.contactWrapper}>
          <View style={[styles.contactRow, styles.contactRowUnderline]}>
            <Icon source="ticket-percent-outline" size={24} color={customColors.main} />
            <ThemedText style={styles.contactTextLabel}>Voucher</ThemedText>
          </View>

          <View style={[styles.contactRow, styles.contactRowUnderline]}>
            <FontAwesome5 name="headset" size={24} color={customColors.main} />
            <ThemedText style={styles.contactTextLabel}>Contact Us:</ThemedText>
          </View>
        </View>

        <View style={styles.contactWrapper1}>
          <View style={styles.contactRow1}>
            <Feather name="phone-call" size={24} color={customColors.main} />
            <ThemedText style={styles.contactTextLabel}>7777880880</ThemedText>
          </View>

          <View style={styles.contactRow1}>
            <Entypo name="mail" size={24} color={customColors.main} />
            <ThemedText style={styles.contactTextLabel}>support@cabbazar.com</ThemedText>
          </View>
        </View>

        {/* Logout */}
        <LogOutButton navigateTo="Login" />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: scaleWidth(70),
    borderTopRightRadius: scaleWidth(70),
    marginTop: -scaleHeight(50),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: scaleWidth(8),
    elevation: 5,
    paddingHorizontal: scaleWidth(30),
  },
  editIcon: {
    position: "absolute",
    top: scaleHeight(20),
    right: scaleWidth(30),
    zIndex: 100,
    backgroundColor: "white",
    padding: scaleWidth(8),
    borderRadius: scaleWidth(20),
    elevation: 5,
  },
  scrollContent: {
    paddingHorizontal: scaleWidth(24),
    paddingVertical: scaleHeight(50),
  },
  inputWrapper: {
    marginBottom: scaleHeight(40),
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: scaleHeight(8),
  },
  label: {
    fontSize: scaleFont(18),
    fontWeight: "600",
    color: "#000000",
  },
  input: {
    fontSize: scaleFont(13),
    paddingVertical: scaleHeight(10),
    color: "#000",
    borderBottomWidth: 0.4,
    borderBottomColor: "#000000",
  },
  editableInput: {
    borderBottomColor: customColors.main,
    borderBottomWidth: 1.5,
  },
  contactWrapper: {
    marginTop: scaleHeight(30),
    marginBottom: scaleHeight(10),
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: scaleHeight(18),
    paddingVertical: scaleHeight(6),
  },
  contactWrapper1: {
    marginBottom: scaleHeight(20),
  },
  contactRow1: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: scaleHeight(12),
  },
  contactRowUnderline: {
    borderBottomWidth: 0.4,
    borderBottomColor: "#000000",
    paddingBottom: scaleHeight(16),
  },
  contactTextLabel: {
    fontSize: scaleFont(18),
    color: "#000000",
    marginLeft: scaleWidth(8),
    fontWeight: "600",
  },
  loadingView: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});