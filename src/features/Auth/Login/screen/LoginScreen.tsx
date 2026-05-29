import SafeAreaWrapper from '@/components/SafeAreaWrapper';

import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '@/shared/theme/scaling.constant';
import {
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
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
import loginpage from '@/assets/images/joincablogin.jpeg';
import { directLogin } from '@/services/auth/directLogin';
import { useAuthStore } from '@/shared/store/useAuthStore';
import ThemedText from '@/components/themed/ThemedText';
import ThemedView from '@/components/themed/ThemedView';

export default function LoginScreen() {
  const navigation = useNavigation<any>();
  const [mobileNumber, setMobileNumber] = useState('');
  const [loading, setLoading] = useState(false);

  // Captcha state
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha());
  const [userCaptcha, setUserCaptcha] = useState('');

  const { fcmToken, login } = useAuthStore();

  function generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let newCode = '';
    for (let i = 0; i < 4; i++) {
      newCode += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return newCode;
  }

  const handleRefreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setUserCaptcha('');
  };

  const handleDirectLogin = async () => {
    if (!mobileNumber || mobileNumber.length < 10) {
      Alert.alert('Invalid Number', 'Please enter a valid mobile number');
      return;
    }

    // ✅ Extract only the last 10 digits (ignore +91 or any dial code)
    const cleanNumber = mobileNumber.replace(/\D/g, '').slice(-10);

    if (cleanNumber.length !== 10) {
      Alert.alert('Invalid Number', 'Please enter a valid 10-digit number');
      return;
    }

    if (userCaptcha.trim().toUpperCase() !== captchaCode.toUpperCase()) {
      Alert.alert('Captcha Mismatch', 'Please enter the correct captcha code');
      handleRefreshCaptcha();
      return;
    }

    try {
      setLoading(true);

      console.log("📱 Attempting direct login for:", cleanNumber);
      console.log("🔔 FCM Token:", fcmToken);

      const response = await directLogin({
        phoneNumber: cleanNumber,
        fcmToken: fcmToken || '',
      });

      console.log("✅ Direct Login Response:", response);

      const { token, user, newUser } = response.data || response;

      if (newUser) {
        // 🆕 New user - redirect to registration
        Alert.alert(
          'Welcome!',
          'Please complete your profile to continue.',
          [
            {
              text: 'Continue',
              onPress: () => navigation.navigate('Signup', {
                phoneNumber: cleanNumber,
                fcmToken: fcmToken || ''
              })
            }
          ]
        );
      } else {
        // 👤 Existing user - login directly
        if (token) {
          await login(token);
          console.log("✅ User logged in successfully");

          Alert.alert(
            'Welcome Back!',
            `Hello ${user?.name || 'User'}!`,
            [
              {
                text: 'Continue',
                onPress: () => navigation.reset({
                  index: 0,
                  routes: [{ name: 'Home' }],
                })
              }
            ]
          );
        } else {
          Alert.alert('Error', 'Login failed. Please try again.');
        }
      }
    } catch (error: any) {
      console.error("❌ Direct Login Error:", error);
      Alert.alert('Login Failed', error?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <ImageBackground source={loginpage} style={styles.background} resizeMode="cover">
        <KeyboardAvoidingView
          behavior="height"
          // style={styles.container}
          keyboardVerticalOffset={scaleHeight(0)}

        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <ThemedView style={styles.headerContainer}>
                <ThemedText style={styles.title}>For a one-way</ThemedText>
                <ThemedText style={styles.title}>outstation trip</ThemedText>
                <ThemedText style={styles.title}>pay for</ThemedText>
                <ThemedText style={styles.title}>one way only.</ThemedText>
              </ThemedView>

              <ThemedView style={styles.formContainer}>
                <MobileNumberInput
                  mobileNumber={mobileNumber}
                  setMobileNumber={setMobileNumber}
                />

                <ThemedView style={styles.centeredSection}>
                  <CaptchaInput
                    captchaCode={captchaCode}
                    onChangeCode={setCaptchaCode}
                    onRefresh={handleRefreshCaptcha}
                    userInput={userCaptcha}
                    setUserInput={setUserCaptcha}
                  />
                  <StartButton onPress={handleDirectLogin} loading={loading} />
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
