import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View, ScrollView } from 'react-native';
import { ThemedView, ThemedText } from '@/components/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/theme/scaling.constant';
import { Icon } from 'react-native-paper';

import LogOutButton from '@/screens/Home/utils/LogoutButton';
import MobileNumberInput from '@/screens/Login/components/MobileNumberInput';
import ProfileMobileInput from './ProfileMobileInput';
import ChangePasswordButton from './ChangePassword';

export default function FormSection() {
  const [agreed, setAgreed] = useState(false);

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
            {/* <ThemedText style={styles.required}>*</ThemedText> */}
          </View>
          <TextInput
            placeholder="Enter your name here"
            style={styles.input}
            placeholderTextColor="#999"
          />
        </View>

        {/* Email */}
        <View style={styles.inputWrapper}>
          <View style={styles.labelRow}>
            <ThemedText style={styles.label}>Email</ThemedText>
            {/* <ThemedText style={styles.required}>*</ThemedText> */}
          </View>
          <TextInput
            placeholder="Enter your email here"
            style={styles.input}
            placeholderTextColor="#999"
            keyboardType="email-address"
          />
        </View>

        {/* Mobile */}
        <View style={styles.inputWrapper}>
          <View style={styles.labelRow}>
            <ThemedText style={styles.label}>Mobile</ThemedText>
            {/* <ThemedText style={styles.required}>*</ThemedText> */}
          </View>
          <ProfileMobileInput />
          <View style={styles.underline} />
        </View>
        <View>
            <ChangePasswordButton navigateTo='' />
        </View>

        {/* Contact Info */}
        <View style={styles.contactWrapper}>
          <ThemedText style={styles.contactText}>
            <Icon source="ticket-percent-outline" size={24} color="#333" />{' '}
            <ThemedText style={styles.contactBold}>8027812</ThemedText>
          </ThemedText>
          <ThemedText style={styles.contactText}>
            📞 Contact Us: <ThemedText style={styles.contactBold}>8027812</ThemedText>
          </ThemedText>
          <ThemedText style={styles.contactText}>
            ✉️ Email:{' '}
            <ThemedText style={styles.contactBold}>support@example.com</ThemedText>
          </ThemedText>
        </View>

        {/* Submit Button */}
        <LogOutButton navigateTo="" />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -scaleHeight(40),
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
    color: '#333',
  },
  required: {
    fontSize: scaleFont(16),
    color: '#000',
    marginLeft: 4,
    marginTop: -5,
  },
  input: {
    fontSize: scaleFont(13),
    paddingVertical: scaleHeight(10),
    color: '#000',
    borderBottomWidth: 1,
    borderBottomColor: '#141313',
  },
  underline: {
    height: 1,
    backgroundColor: '#141313',
  },
  contactWrapper: {
    marginTop: scaleHeight(30),
    marginBottom: scaleHeight(20),
  },
  contactText: {
    fontSize: scaleFont(13),
    color: '#555',
    marginBottom: scaleHeight(6),
  },
  contactBold: {
    fontWeight: '700',
    color: '#000',
  },
});
