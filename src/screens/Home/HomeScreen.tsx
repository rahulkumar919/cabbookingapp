import React from 'react';
import {
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/constants/scaling.constant';
import SafeAreaWrapper from '@/components/layout/container/SafeAreaWrapper';
import { ThemedText, ThemedView } from '@/components/layout/themed';

import MobileNumberInput from './components/MobileNumberInput';
import CaptchaInput from './components/CaptchaInput';
import StartButton from './components/StartButton';

export default function HomeScreen() {
  return (
    <SafeAreaWrapper>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
        keyboardVerticalOffset={scaleHeight(40)}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ThemedView style={styles.innerContainer}>
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {/* Header Section */}
              <ThemedView style={styles.headerContainer}>
                <ThemedText style={styles.title}>For a one-way</ThemedText>
                <ThemedText style={styles.title}>outstation trip</ThemedText>
                <ThemedText style={styles.title}>pay for</ThemedText>
                <ThemedText style={styles.title}>one way only.</ThemedText>
              </ThemedView>

              {/* Form Section */}
              <ThemedView style={styles.formContainer}>
                <MobileNumberInput />

                {/* Center Captcha and Button */}
                <ThemedView style={styles.centeredSection}>
                  <CaptchaInput />
                  <StartButton navigateTo="NextScreen" />
                </ThemedView>
              </ThemedView>
            </ScrollView>
          </ThemedView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  innerContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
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
    fontFamily: 'DM Sans',
    fontSize: scaleFont(42),
    fontWeight: '500',
    textAlign: 'left',
    lineHeight: scaleHeight(46),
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