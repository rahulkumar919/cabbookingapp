import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed';
import HeaderSection from '../component/HeaderSection';
import ProfileImageSection from '../component/ProfileImageSection';
import FormSection from '../component/FormSection';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';





export default function ProfileScreen() {
  return (
      <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
    <ThemedView style={styles.container}>
      <HeaderSection />
      <ProfileImageSection/>
      <FormSection />
    </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffb300',
  },
});