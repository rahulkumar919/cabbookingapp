import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import HeaderSection from '@/components/Header';





export default function AirportTransferTripScreen() {
  return (
      <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
    <ThemedView style={styles.container}>
<HeaderSection
  screen="AirportTransfer"
  countries={['India', 'USA']}
  time="10:30 AM - 6:00 PM"
    subtitle="Airport Transfer Trip"
/>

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