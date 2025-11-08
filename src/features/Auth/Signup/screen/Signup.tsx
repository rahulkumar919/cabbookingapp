import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import HeaderSection from '../HeaderSection';
import FormSection from '../FormSection';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';

import { useRoute } from '@react-navigation/native';
import customColors from '@/shared/theme/style.constant';
import ThemedView from '@/components/themed/ThemedView';

export default function SignupScreen() {
  const route = useRoute<any>();
  const { phoneNumber } = route.params || {};

  return (
    <SafeAreaWrapper>
      <ThemedView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <HeaderSection />
          <FormSection phoneNumber={phoneNumber} />
        </ScrollView>
      </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: customColors.main,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
