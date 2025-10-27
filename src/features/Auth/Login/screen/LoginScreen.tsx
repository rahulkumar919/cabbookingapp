import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import { ThemedText, ThemedView } from '@/components/themed';
import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '@/shared/theme/scaling.constant';
import {
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import MobileNumberInput from '../component/MobileNumberInput';
import CaptchaInput from '../component/CaptchaInput';
import StartButton from '../component/StartButton';
import loginpage from '@/assets/images/Loginperfect.png';

import { sendOtp } from '@/services/auth/login';
import { useAuthStore } from '@/shared/store/useAuthStore';

export default function LoginScreen() {
  const navigation = useNavigation<any>();
  const [mobileNumber, setMobileNumber] = useState('');
  const [loading, setLoading] = useState(false);

  // ✅ Zustand store hook for auth
  const { fcmToken } = useAuthStore();

const handleSendOtp = async () => {
  if (!mobileNumber || mobileNumber.length < 10) {
    Alert.alert('Invalid Number', 'Please enter a valid mobile number');
    return;
  }

  try {
    setLoading(true);

    const response = await sendOtp({
      phoneNumber: mobileNumber,
      fcmToken: fcmToken || '',
    });
    
    console.log("Current FCM Token:", fcmToken);
    console.log("✅ OTP sent to:", mobileNumber);

    Alert.alert('Success', response.message);

    // ✅ FIX: Pass the mobile number from state, not response
    navigation.navigate('Otp', { phoneNumber: mobileNumber });
  } catch (error: any) {
    Alert.alert('Error', error?.message || 'Something went wrong');
  } finally {
    setLoading(false);
  }
};


  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <ImageBackground source={loginpage} style={styles.background} resizeMode="cover">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.container}
          keyboardVerticalOffset={scaleHeight(40)}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {/* Header */}
              <ThemedView style={styles.headerContainer}>
                <ThemedText style={styles.title}>For a one-way</ThemedText>
                <ThemedText style={styles.title}>outstation trip</ThemedText>
                <ThemedText style={styles.title}>pay for</ThemedText>
                <ThemedText style={styles.title}>one way only.</ThemedText>
              </ThemedView>

              {/* Form Section */}
              <ThemedView style={styles.formContainer}>
                <MobileNumberInput
                  mobileNumber={mobileNumber}
                  setMobileNumber={setMobileNumber}
                />

                <ThemedView style={styles.centeredSection}>
                  <CaptchaInput />
                  <StartButton onPress={handleSendOtp} loading={loading} />
                </ThemedView>
              </ThemedView>
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </ImageBackground>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: scaleWidth(16),
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(24),
    paddingVertical: scaleHeight(40),
  },
  headerContainer: {
    alignItems: 'flex-start',
    width: '100%',
    marginBottom: scaleHeight(30),
  },
  title: {
    color: '#595353',
    fontSize: scaleFont(38),
    fontWeight: '500',
    textAlign: 'left',
    width: '100%',
  },
  formContainer: {
    width: '100%',
    alignItems: 'flex-start',
    gap: scaleHeight(28),
  },
  centeredSection: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
