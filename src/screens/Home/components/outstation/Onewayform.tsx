import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView, ThemedText } from '@/components/themed';
import { scaleHeight, scaleFont, scaleWidth } from '@/theme/scaling.constant';
import PickupDateTime from '../Pickupdatetime';

const OneWayForm = () => {
  return (
       <ThemedView >
   <PickupDateTime/>
       </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#fdb813',
    padding: scaleHeight(16),
    borderRadius: scaleHeight(12),
  },
  title: {
    fontSize: scaleFont(20),
    fontWeight: '600',
    marginBottom: scaleHeight(12),
  },
  label: {
    fontSize: scaleFont(16),
    marginVertical: scaleHeight(4),
  },
});

export default OneWayForm;
