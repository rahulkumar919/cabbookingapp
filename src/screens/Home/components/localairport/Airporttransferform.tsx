import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView, ThemedText } from '@/components/themed';
import { scaleHeight, scaleFont, scaleWidth } from '@/theme/scaling.constant';
import PickupDateTime from '../Pickupdatetime';
import { InlineSingleSelect } from '../SingleSelect';
import { items2 } from '@/utils/singleselectinline.utils';

export default function AirportTransferForm() {
    const [selected, setSelected] = useState('');
  return (
    <ThemedView style={styles.container}>
      <PickupDateTime/>
          <InlineSingleSelect
              label="Select To/From:"
              items={items2}
              selectedItem={selected}
              onSelect={setSelected}
              
            />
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
