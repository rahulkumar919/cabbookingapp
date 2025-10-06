import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView, ThemedText } from '@/components/themed';
import { scaleHeight, scaleFont, scaleWidth } from '@/theme/scaling.constant';
import PickupDateTime from '../Pickupdatetime';

export default function AirportTransferForm() {
  return (
    <ThemedView style={styles.container}>
      <PickupDateTime/>
      {/* <ThemedText style={styles.title}>Airport Transfer Input Form</ThemedText>
      <ThemedText style={styles.subText}>Coming soon...</ThemedText> */}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    // backgroundColor: '#fdb813',
    padding: scaleHeight(16),
    borderRadius: scaleHeight(12),
    alignItems: 'center',
    marginVertical: scaleHeight(20),
  },
  title: {
    fontSize: scaleFont(20),
    fontWeight: '600',
    marginBottom: scaleHeight(12),
  },
  subText: {
    fontSize: scaleFont(16),
    color: '#777',
    marginTop: scaleHeight(8),
  },
});
