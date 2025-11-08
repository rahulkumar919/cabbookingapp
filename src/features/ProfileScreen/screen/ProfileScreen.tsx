import React from 'react';
import { KeyboardAvoidingView, StatusBar, StyleSheet } from 'react-native';

import HeaderSection from '../component/HeaderSection';
import ProfileImageSection from '../component/ProfileImageSection';
import FormSection from '../component/FormSection';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import { scaleHeight } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import ThemedView from '@/components/themed/ThemedView';





export default function ProfileScreen() {
  return (
      <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
          <KeyboardAvoidingView
        behavior="height" // ✅ works best for Android
        keyboardVerticalOffset={scaleHeight(0)} // adjust if a header overlaps
        style={{ flex: 1 }}
      >
    <ThemedView style={styles.container}>
      <HeaderSection />
      <ProfileImageSection/>
      <FormSection />
    </ThemedView>
          </KeyboardAvoidingView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: customColors.main,
  },
});