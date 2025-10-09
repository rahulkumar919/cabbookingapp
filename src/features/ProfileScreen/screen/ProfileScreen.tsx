import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed';
import HeaderSection from '../component/HeaderSection';
import ProfileImageSection from '../component/ProfileImageSection';
import FormSection from '../component/FormSection';





export default function ProfileScreen() {
  return (
    <ThemedView style={styles.container}>
      <HeaderSection />
      <ProfileImageSection/>
      <FormSection />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffb300',
  },
});