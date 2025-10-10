import { ThemedView } from '@/components/themed';
import { scaleHeight } from '@/shared/theme/scaling.constant';
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import GetPrices from '../../utils/GetPrices';
import PickupDateTime from '../../utils/Pickupdatetime';
import ReturnDate from '../../utils/Returndate';
import CitySelector from './CitySelector';

const RoundTripForm = () => {
  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <ThemedView style={styles.container}>
        {/* Pickup and Return */}
        <PickupDateTime />
        <ReturnDate />

        {/* City selector section */}
        <CitySelector />
        <GetPrices navigateTo='RoundTrip'/>
      </ThemedView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: scaleHeight(60),
  },
  container: {
    width: '100%',
    padding: scaleHeight(16),
    borderRadius: scaleHeight(12),
    gap: scaleHeight(40), // adds space between each section
  },
});

export default RoundTripForm;
