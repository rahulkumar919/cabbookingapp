import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView, ThemedText } from '@/components/themed';
import { scaleHeight, scaleFont, scaleWidth } from '@/theme/scaling.constant';
import PickupDateTime from '../Pickupdatetime';


import { InlineSingleSelect } from '../SingleSelect';

import { items } from '@/utils/singleselectinline.utils';
import { SingleInputSelector } from './SIngleInputSelector';
import { cities } from '@/utils/cities.utils';

export default function LocalRentalForm() {
  const [selected, setSelected] = useState('');

  const [pickup, setPickup] = useState('');
  return (
    <ThemedView >
<PickupDateTime />
      <SingleInputSelector
        label="From"
        cities={cities}
        selectedCity={pickup}
        onSelect={setPickup}
        dotColor="#2E86DE"
        placeholder="Pickup City"
      />


        <InlineSingleSelect
        label="Select Package:"
        items={items}
        selectedItem={selected}
        onSelect={setSelected}
        
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#fdb813',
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
