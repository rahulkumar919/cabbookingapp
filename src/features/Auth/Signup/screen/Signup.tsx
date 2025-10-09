
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import HeaderSection from '../HeaderSection';
import FormSection from '../FormSection';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import { ThemedView } from '@/components/themed';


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

