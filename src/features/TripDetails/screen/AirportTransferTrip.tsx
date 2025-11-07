import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { ThemedView } from '@/components/themed';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import HeaderSection from '@/components/Header';

import AirportTransferMain from '../component/airporttransportdetails/AirportTransferMain';
import customColors from '@/shared/theme/style.constant';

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
          screen="LocalTrip"
          countries={['India']}
          time="10:30 AM - 6:00 PM"
          subtitle="Airport Transfer"
        />

        {/* Wrap the car list inside a container for spacing */}
        <View style={styles.listWrapper}>
  <AirportTransferMain/>
        </View>
      </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:customColors.main, // yellowish background
  },
  listWrapper: {
    flex: 1,
    marginTop: 10, // adds space between header and car list
  },
});
