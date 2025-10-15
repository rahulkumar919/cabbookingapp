import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed';

import SafeAreaWrapper from '@/components/SafeAreaWrapper';

import BuyHeaderSection from '@/components/BuyHeader';
import TripMain from '../component/sidebarComponent/TripMain';






export default function MyTripScreen() {
  return (
      <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
    <ThemedView style={styles.container}>
    <BuyHeaderSection
          screen="MyTrip"
  cars=''
          subtitle="Local"
        />
        <TripMain/>
  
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