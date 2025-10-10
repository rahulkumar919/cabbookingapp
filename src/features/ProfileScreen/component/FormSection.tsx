import { ThemedText, ThemedView } from '@/components/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Icon } from 'react-native-paper';


import LogOutButton from '@/features/Home/Maintab/utils/LogoutButton';
import ChangePasswordButton from './ChangePassword';
import ProfileMobileInput from './ProfileMobileInput';
import { Entypo, Feather, FontAwesome5, MaterialIcons } from '@expo/vector-icons';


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
{/* Contact Info */}
<View style={styles.contactWrapper}>
  {/* Rows with underline */}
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
    {/* Rows without underline */}
  <View style={styles.contactRow1}>
    <Feather name="phone-call" size={24} color="#fdb813" />
    <ThemedText style={styles.contactTextLabel}>7777880880</ThemedText>
  </View>

  <View style={styles.contactRow1}>
    <Entypo name="mail" size={24} color="#fdb813" />
    <ThemedText style={styles.contactTextLabel}>support@cabbazar.com</ThemedText>
  </View>
</View>


        {/* Submit Button */}
        <LogOutButton navigateTo="Login" />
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
  color: '#000000',
    // color: '#333',/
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
    borderBottomWidth: 0.4,
    borderBottomColor:'#000000',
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
  // paddingVertical: scaleHeight(6),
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

  contactBold: {
    fontWeight: '700',
    color: '#000',
  },
});
