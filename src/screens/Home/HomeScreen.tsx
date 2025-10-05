import React from 'react';
import {
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '@/constants/scaling.constant';
import SafeAreaWrapper from '@/components/layout/container/SafeAreaWrapper';
import { ThemedText, ThemedView } from '@/components/layout/themed';
import customColors from '@/constants/style.constant';
import MobileNumberInput from './components/MobileNumberInput';
import CaptchaInput from './components/CaptchaInput';

export default function HomeScreen() {
  return (
    <SafeAreaWrapper>
      <KeyboardAvoidingView
        behavior="padding"
        style={styles.container}
        keyboardVerticalOffset={
          Platform.OS === 'ios' ? scaleHeight(40) : scaleHeight(20)
        }
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ThemedView style={styles.innerContainer}>
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
            >
              <ThemedView style={styles.headerContainer}>
                <ThemedView style={styles.heading}>
                  <ThemedText style={styles.title}>For a one-way </ThemedText>
                  <ThemedText style={styles.title}>outstation trip </ThemedText>
                  <ThemedText style={styles.title}>pay for </ThemedText>
                  <ThemedText style={styles.title}>one way only.</ThemedText>
                </ThemedView>
              </ThemedView>

              <ThemedView style={styles.formContainer}>
                <MobileNumberInput />
                <CaptchaInput />
              </ThemedView>
            </ScrollView>
          </ThemedView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
//   innerContainer: { flex: 1 },
  scrollContent: {
    paddingHorizontal: scaleWidth(20),
    paddingBottom: scaleHeight(80),
  },
  headerContainer: { alignItems: 'center', marginBottom: scaleHeight(20) },
  heading: {
    marginTop:scaleHeight(10)
  },
  title: {
    color: '#595353',
    fontFamily: 'DM Sans',
    fontSize: scaleFont(44),
    fontWeight: '500',
    // lineHeight: scaleHeight(30),
  },
  description: {
    color: '#777',
    fontFamily: 'DM Sans',
    fontSize: scaleFont(16),
    fontWeight: '400',
    lineHeight: scaleHeight(22),
    marginTop: scaleHeight(8),
  },
  imageUploader: {
    width: scaleWidth(86),
    height: scaleHeight(86),
    backgroundColor: '#F1567D',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: scaleWidth(100),
    alignSelf: 'center',
    marginVertical: scaleHeight(20),
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    borderRadius: scaleWidth(100),
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: scaleHeight(24),
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: scaleWidth(20),
  },
  genderText: {
    color: '#1F1F1F',
    fontFamily: 'DM Sans',
    fontSize: scaleFont(14),
    fontWeight: '400',
    lineHeight: scaleHeight(18),
  },
  formContainer: { gap: scaleHeight(24) },
  inputContainer: { gap: scaleHeight(8) },
  label: {
    color: '#9E9E9E',
    fontFamily: 'DM Sans',
    fontSize: scaleFont(13),
    fontWeight: '500',
    lineHeight: scaleHeight(16),
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingVertical: scaleHeight(8),
    color: '#1F1F1F',
    fontFamily: 'DM Sans',
    fontSize: scaleFont(16),
    fontWeight: '500',
    lineHeight: scaleHeight(22),
  },
  disabledInput: { color: '#888' },
  inputWrapper: { flexDirection: 'row', alignItems: 'center' },
  applyButton: {
    backgroundColor: customColors.primary,
    paddingVertical: scaleHeight(8),
    paddingHorizontal: scaleWidth(16),
    borderRadius: scaleWidth(6),
    marginLeft: scaleWidth(8),
    minWidth: scaleWidth(80),
  },
  applyButtonDisable: { backgroundColor: '#76bdec' },
  applyButtonText: {
    color: '#fff',
    fontSize: scaleFont(14),
    fontWeight: '700',
  },
  footer: {
    paddingVertical: scaleHeight(16),
    paddingHorizontal: scaleWidth(20),
    backgroundColor: '#fff',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  button: { padding: scaleHeight(16) },
  btn: {
    width: '100%',
    height: scaleHeight(48),
    backgroundColor: customColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: scaleWidth(24),
  },
  buttonText: {
    color: '#fff',
    fontFamily: 'DM Sans',
    fontSize: scaleFont(16),
    fontWeight: '700',
    lineHeight: scaleHeight(22),
  },
  errorText: {
    color: 'red',
    fontFamily: 'DM Sans',
    fontSize: scaleFont(12),
    marginTop: scaleHeight(4),
    textAlign: 'center',
  },
});
