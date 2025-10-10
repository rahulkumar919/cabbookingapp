import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import { cities } from '@/shared/utils/cities.utils';
import { items3 } from '@/shared/utils/singleselectinline.utils';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import GetPrices from '../../utils/GetPrices';
import PickupDateTime from '../../utils/Pickupdatetime';
import { SingleInputSelector } from '../../utils/SIngleInputSelector';
import { InlineSingleSelect } from '../../utils/SingleSelect';

export default function LocalRentalForm() {
  const [selected, setSelected] = useState('');
  const [pickup, setPickup] = useState('');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >



      {/* Pickup Date & Time */}
      <View style={styles.section}>

        <PickupDateTime />
      </View>

      {/* Pickup City Selector */}
      <View style={styles.section}>
        <SingleInputSelector
          label="From"
          cities={cities}
          selectedCity={pickup}
          onSelect={setPickup}
          dotColor="#000000"
          placeholder="Pickup City"
        />
      </View>

      {/* Package Selection */}
      <View style={styles.section}>
        <InlineSingleSelect
          label="Select Package:"
          items={items3}
          selectedItem={selected}
          onSelect={setSelected}
        />
      </View>
      <GetPrices navigateTo='LocalRentalTrip'/>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    paddingHorizontal: scaleWidth(16),
  },
  scrollContent: {
    paddingBottom: scaleHeight(60),
  },
  title: {
    fontSize: scaleFont(20),
    fontWeight: '700',
    marginTop: scaleHeight(10),
    marginBottom: scaleHeight(20),
    color: '#111',
    textAlign: 'center',
  },
  section: {
    marginBottom: scaleHeight(22),
  },
  sectionLabel: {
    fontSize: scaleFont(16),
    fontWeight: '600',
    marginBottom: scaleHeight(10),
    color: '#333',
  },
  summaryBox: {
    borderWidth: 1,
    borderColor: '#fdb813',
    backgroundColor: '#fff9e6',
    borderRadius: scaleWidth(12),
    padding: scaleWidth(14),
    marginTop: scaleHeight(10),
  },
  summaryTitle: {
    fontSize: scaleFont(17),
    fontWeight: '700',
    color: '#000',
    marginBottom: scaleHeight(8),
  },
  summaryText: {
    fontSize: scaleFont(15),
    color: '#444',
    marginBottom: scaleHeight(4),
  },
});
