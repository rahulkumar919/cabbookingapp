import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView, ThemedText } from '@/components/themed';

const RoundTripForm = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Round Trip Booking</ThemedText>

      {/* You can later replace these with actual form fields */}
      <ThemedText style={styles.label}>Pickup Location</ThemedText>
      <ThemedText style={styles.label}>Destination</ThemedText>
      <ThemedText style={styles.label}>Departure Date</ThemedText>
      <ThemedText style={styles.label}>Return Date</ThemedText>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 16,
    borderRadius: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    marginVertical: 4,
  },
});

export default RoundTripForm;
