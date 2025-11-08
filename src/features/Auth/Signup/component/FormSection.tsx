import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { Icon } from 'react-native-paper';

import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '../../../../shared/theme/scaling.constant';
import ProceedButton from './ProceedButton';
import SignupCaptchaInput from './Signupcaptcha';
import ThemedText from '@/components/themed/ThemedText';
import ThemedView from '@/components/themed/ThemedView';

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

      {/* ✅ Terms & Conditions */}
      <TouchableOpacity
        style={styles.termsWrapper}
        onPress={() => setAgreed(!agreed)}
        activeOpacity={0.7}
      >
        <Icon
          source={agreed ? 'checkbox-marked' : 'checkbox-blank-outline'}
          size={26}
          color={agreed ? '#FFD966' : '#999'}
        />
        <View style={styles.textContainer}>
          <ThemedText style={styles.termsText}>
            I agree to the Terms & Conditions of this service and
          </ThemedText>
          <ThemedText style={styles.policyText}> Cancellation Policy</ThemedText>
        </View>
      </TouchableOpacity>
      <ProceedButton navigateTo="Home" />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: scaleWidth(32),
    borderTopRightRadius: scaleWidth(32),
    paddingHorizontal: scaleWidth(24),
    paddingVertical: scaleHeight(30),
    marginTop: -scaleHeight(40),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: scaleWidth(8),
    elevation: 5,
  },

  // Inputs
  inputWrapper: {
    width: '100%',
    marginBottom: scaleHeight(40),
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
  },
  label: {
    fontSize: scaleFont(13),
    fontWeight: '700',
    color: '#333',
  },
  required: {
    fontSize: scaleFont(16),
    color: '#000',
    marginLeft: scaleWidth(4),
    marginTop: scaleHeight(-2),
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#141313',
    fontSize: scaleFont(12),
    paddingVertical: scaleHeight(19),
    color: '#000',
  },

  // Terms section (clean alignment)
  termsWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start', // align icon with first text line
    marginTop: scaleHeight(20),
  },
  textContainer: {
    flex: 1,
    marginLeft: scaleWidth(10),
    flexWrap: 'wrap',
    flexDirection: 'row',
    alignItems: 'center',
  },
  termsText: {
    fontSize: scaleFont(12),
    color: '#555',
  },
  policyText: {
    marginTop: scaleHeight(5),
    fontSize: scaleFont(14),
    color: '#800080', // Purple for "Cancellation Policy"
    fontWeight: '600',
  },
});

