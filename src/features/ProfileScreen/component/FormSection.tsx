import { ThemedText, ThemedView } from '@/components/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import React from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Icon } from 'react-native-paper';
import LogOutButton from '@/features/Home/Maintab/utils/LogoutButton';
import ChangePasswordButton from './ChangePassword';
import { Entypo, Feather, FontAwesome5 } from '@expo/vector-icons';
import { useAuthStore } from '@/shared/store/useAuthStore';


export default function FormSection() {
  const { user } = useAuthStore();

  if (!user) {
    return (
      <ThemedView style={styles.loadingView}>
        <ThemedText style={{ fontSize: scaleFont(16) }}>Loading profile...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Full Name */}
        <View style={styles.inputWrapper}>
          <View style={styles.labelRow}>
            <ThemedText style={styles.label}>Name</ThemedText>
          </View>
          <TextInput
            value={user.name || ''}
            editable={false}
            style={styles.input}
            placeholderTextColor="#999"
          />
        </View>

        {/* Email */}
        <View style={styles.inputWrapper}>
          <View style={styles.labelRow}>
            <ThemedText style={styles.label}>Email</ThemedText>
          </View>
          <TextInput
            value={user.email || 'N/A'}
            editable={false}
            style={styles.input}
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
            value={user.phoneNumber || ''}
            editable={false}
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
            <Icon source="ticket-percent-outline" size={24} color="#fdb813" />
            <ThemedText style={styles.contactTextLabel}>Voucher</ThemedText>
          </View>

          <View style={[styles.contactRow, styles.contactRowUnderline]}>
            <FontAwesome5 name="headset" size={24} color="#fdb813" />
            <ThemedText style={styles.contactTextLabel}>Contact Us:</ThemedText>
          </View>
        </View>

        <View style={styles.contactWrapper1}>
          <View style={styles.contactRow1}>
            <Feather name="phone-call" size={24} color="#fdb813" />
            <ThemedText style={styles.contactTextLabel}>7777880880</ThemedText>
          </View>

          <View style={styles.contactRow1}>
            <Entypo name="mail" size={24} color="#fdb813" />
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
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 70,
    borderTopRightRadius: 70,
    marginTop: -scaleHeight(50),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    paddingHorizontal: scaleWidth(30),
  },
  scrollContent: {
    paddingHorizontal: scaleWidth(24),
    paddingVertical: scaleHeight(30),
  },
  inputWrapper: {
    marginBottom: scaleHeight(40),
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(8),
  },
  label: {
    fontSize: scaleFont(18),
    fontWeight: '600',
    color: '#000000',
  },
  input: {
    fontSize: scaleFont(13),
    paddingVertical: scaleHeight(10),
    color: '#000',
    borderBottomWidth: 0.4,
    borderBottomColor: '#000000',
  },
  underline: {
    height: 0.4,
    backgroundColor: '#000000',
  },
  contactWrapper: {
    marginTop: scaleHeight(30),
    marginBottom: scaleHeight(10),
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(18),
    paddingVertical: scaleHeight(6),
  },
  contactWrapper1: {
    marginBottom: scaleHeight(20),
  },
  contactRow1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
  },
  contactRowUnderline: {
    borderBottomWidth: 0.4,
    borderBottomColor: '#000000',
    paddingBottom: scaleHeight(16),
  },
  contactTextLabel: {
    fontSize: scaleFont(18),
    color: '#000000',
    marginLeft: scaleWidth(8),
    fontWeight: '600',
  },
  loadingView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
