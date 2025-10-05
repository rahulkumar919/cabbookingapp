import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { ThemedText, ThemedView } from '@/components/layout/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/constants/scaling.constant';
import { Icon } from 'react-native-paper';
import SignupCaptchaInput from './Signupcaptcha';

export default function FormSection() {
  const [agreed, setAgreed] = useState(false);

  return (
    <ThemedView style={styles.formContainer}>
      {/* Full Name */}
      <ThemedView style={styles.inputWrapper}>
        <ThemedView style={styles.labelRow}>
          <ThemedText style={styles.label}>Name</ThemedText>
          <ThemedText style={styles.required}>*</ThemedText>
        </ThemedView>
        <TextInput placeholder="Enter your name here" style={styles.input} />
      </ThemedView>

      {/* Email */}
      <ThemedView style={styles.inputWrapper}>
        <ThemedView style={styles.labelRow}>
          <ThemedText style={styles.label}>Email</ThemedText>
          <ThemedText style={styles.required}>*</ThemedText>
        </ThemedView>
        <TextInput
          placeholder="Enter your email here"
          style={styles.input}
          keyboardType="email-address"
        />
      </ThemedView>

      {/* Referral */}
      <ThemedView style={styles.inputWrapper}>
        <ThemedView style={styles.labelRow}>
          <ThemedText style={styles.label}>Referral Code (Optional)</ThemedText>
        </ThemedView>
        <TextInput
          placeholder="XXXXXXXXXXXXXXXXXXXX"
          style={styles.input}
          keyboardType="default"
        />
      </ThemedView>

      {/* Captcha Input */}
      <SignupCaptchaInput />

      {/* Terms & Conditions */}
      <TouchableOpacity style={styles.terms}
        style={styles.termsWrapper}
        onPress={() => setAgreed(!agreed)}
        activeOpacity={0.7}
      >
        <Icon
          source={agreed ? 'checkbox-marked' : 'checkbox-blank-outline'}
          size={26}
          color={agreed ? '#FFD966' : '#999'}
        />
        <ThemedText style={styles.termsText}>
          I agree to the Terms & Conditions of this service and
        </ThemedText>
        <ThemedText style={styles.termsText2}>Cancellation Policy</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: scaleWidth(24),
    paddingVertical: scaleHeight(30),
    marginTop: -scaleHeight(40),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  inputWrapper: {
    width: '100%',
    marginBottom: scaleHeight(40),
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(12), // bit more breathing space
  },
  label: {
    fontSize: scaleFont(16),
    fontWeight: '600',
    color: '#333',
  },
  required: {
    fontSize: scaleFont(16),
    color: '#E63946',
    marginLeft: 4,
    marginTop: -2,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#CCC',
    fontSize: scaleFont(16),
    paddingVertical: scaleHeight(10), // ⬅️ Increased padding to create visible gap
    color: '#000',
  },
  termsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: scaleHeight(20),
  },
  termsText: {
    marginLeft: 10,
    fontSize: scaleFont(15),
    color: '#555',
  },
  terms:{
    flexDirection: 'row',
    alignItems: 'center',
  },
  termsText2: {
    marginLeft: 4,
    fontSize: scaleFont(15),
    color: '#010001',
    fontWeight: '600',
  },
});
