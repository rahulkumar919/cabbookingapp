import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';


import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import HeaderSection from '@/components/Header';
import customColors from '@/shared/theme/style.constant';
import ThemedView from '@/components/themed/ThemedView';






export default function TripPlannerScreen() {
  return (
      <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
    <ThemedView style={styles.container}>
    <HeaderSection
          screen="LocalTrip"
          countries={['India']}
          time="10:30 AM - 6:00 PM"
          subtitle="Local"
        />
  
    </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: customColors.main,
  },
});