import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View, ActivityIndicator, Alert } from 'react-native';

import { scaleWidth, scaleHeight, scaleFont } from '@/shared/theme/scaling.constant';
import { Icon } from 'react-native-paper';
import SignupCaptchaInput from './Signupcaptcha';
import { useNavigation } from '@react-navigation/native';
import { register } from '@/services/user/register';
import { useAuthStore } from '@/shared/store/useAuthStore';
import customColors from '@/shared/theme/style.constant';
import ThemedText from '@/components/themed/ThemedText';
import ThemedView from '@/components/themed/ThemedView';

export default function FormSection({ phoneNumber, fcmToken }: { phoneNumber?: string; fcmToken?: string }) {
  const navigation = useNavigation<any>();
  const { login } = useAuthStore();

  const [form, setForm] = useState({ name: '', phoneNumber: phoneNumber || '', email: '', referralCode: '' });
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [captchaValid, setCaptchaValid] = useState(false);

  // Store refreshCaptcha function
const captchaRef = React.useRef<(() => void) | null>(null);
    const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.phoneNumber) {
      Alert.alert('Missing Fields', 'Name and phone number are required.');
      return;
    }

    if (form.name.trim().length < 2) {
      Alert.alert('Invalid Name', 'Name must be at least 2 characters long.');
      return;
    }

    if (!agreed) {
      Alert.alert('Agreement Required', 'Please agree to the Terms & Conditions.');
      return;
    }
if (!captchaValid) {
  Alert.alert('Invalid CAPTCHA', 'CAPTCHA is incorrect. Try again.');
  captchaRef.current?.(); // refresh CAPTCHA automatically
  return;
}

    setLoading(true);
    try {
      console.log('📤 Sending Register Request:', form);
      const response = await register({
        name: form.name.trim(),
        phoneNumber: form.phoneNumber,
        email: form.email.trim(),
        referralCode: form.referralCode?.trim() || '',
        fcmToken: fcmToken || '',
      });

      const token = response?.data?.token;
      if (token) {
        await login(token);
        Alert.alert('Success', 'Registration successful!');
        navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
      } else {
        Alert.alert('Error', 'Token missing from server response.');
        console.error('⚠️ Server response missing token:', response);
      }
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || error?.message || 'Registration failed. Please try again.';
      Alert.alert('Error', errorMsg);
      console.error('❌ Registration Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.formContainer}>
      {/* Full Name */}
      <ThemedView style={styles.inputWrapper}>
        <ThemedView style={styles.labelRow}>
          <ThemedText style={styles.label}>Name</ThemedText>
          <ThemedText style={styles.required}>*</ThemedText>
        </ThemedView>
        <TextInput
          placeholder="Enter your name here"
          style={styles.input}
          value={form.name}
          onChangeText={(text) => handleChange('name', text)}
        />
      </ThemedView>

      {/* Phone (Read-only) */}
      <ThemedView style={styles.inputWrapper}>
        <ThemedView style={styles.labelRow}>
          <ThemedText style={styles.label}>Phone Number</ThemedText>
          <ThemedText style={styles.required}>*</ThemedText>
        </ThemedView>
        <TextInput
          style={[styles.input, { color: '#555' }]}
          value={form.phoneNumber}
          editable={false}
        />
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
          value={form.email}
          onChangeText={(text) => handleChange('email', text)}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </ThemedView>

<SignupCaptchaInput
  onCaptchaMatch={setCaptchaValid}
  refreshCaptchaExternal={(fn) => (captchaRef.current = fn)}
/>


      <TouchableOpacity
style={styles.termsWrapper} onPress={() => setAgreed(!agreed)} activeOpacity={0.7}>
        <Icon
          source={agreed ? 'checkbox-marked' : 'checkbox-blank-outline'}
          size={26}
          color={agreed ? customColors.main : '#999'}
        />
        <View style={styles.textContainer}>
          <ThemedText style={styles.termsText}>
            I agree to the Terms & Conditions of this service and
          </ThemedText>
          <ThemedText style={styles.policyText}> Cancellation Policy</ThemedText>
        </View>
      </TouchableOpacity>

      {/* Submit */}
      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.6 }]}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? <ActivityIndicator color="#000" /> : <ThemedText style={styles.text}>Proceed</ThemedText>}
      </TouchableOpacity>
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
  termsWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
    color: '#800080',
    fontWeight: '600',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: customColors.main,
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(24),
    marginTop: scaleHeight(30),
    alignSelf: 'center',
  },
  text: {
    color: '#000000',
    fontSize: scaleFont(18),
    fontWeight: '500',
  },
});
