import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scaleFont, scaleHeight } from '@/theme/scaling.constant';
import { ThemedText, ThemedView } from '@/components/themed';

export default function LocalRentalForm() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.text}>Local Rental Input Form</ThemedText>
      <Text style={styles.subText}>Coming soon...</Text>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: scaleHeight(20),
  },
  text: {
    fontSize: scaleFont(20),
    fontWeight: '600',
  },
  subText: {
    fontSize: scaleFont(16),
    marginTop: scaleHeight(8),
    color: '#777',
  },
});
