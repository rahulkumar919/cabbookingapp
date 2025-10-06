import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import HeaderSection from './Auth/component/Signup/HeaderSection';
import FormSection from './Auth/component/Signup/FormSection';
import SafeAreaWrapper from '../components/SafeAreaWrapper';
import { ThemedView } from '../components/themed';

export default function SignupScreen() {
  return (
    <SafeAreaWrapper>
      <ThemedView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <HeaderSection />
          <FormSection />
        </ScrollView>
      </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFD966', // yellowish background
  },
  scrollContent: {
    flexGrow: 1,
  },
});

