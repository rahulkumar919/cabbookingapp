import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed';
import HeaderSection from './ProfileScreen/component/HeaderSection';
import ProfileImageSection from './ProfileScreen/component/ProfileImageSection';
import FormSection from './ProfileScreen/component/FormSection';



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