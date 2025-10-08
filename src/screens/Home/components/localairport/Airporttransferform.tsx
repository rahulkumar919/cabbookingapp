import React, { useState } from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { scaleHeight, scaleFont, scaleWidth } from '@/theme/scaling.constant';
import PickupDateTime from '../Pickupdatetime';
import { InlineSingleSelect } from '../SingleSelect';
import { items2 } from '@/utils/singleselectinline.utils';
import { cities } from '@/utils/cities.utils';
import { SingleInputSelector } from './SIngleInputSelector';
import GetPrices from '../GetPrices';

export default function AirportTransferForm() {
  const [selected, setSelected] = useState('');
  const [airport, setAirport] = useState('');
  const [city, setCity] = useState('');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Pickup Date and Time */}
      <View style={styles.section}>
        <PickupDateTime />
      </View>

      {/* Select To/From Airport */}
      <View style={styles.section}>
        <InlineSingleSelect
          label="Select To/From:"
          items={items2}
          selectedItem={selected}
          onSelect={setSelected}
        />
      </View>

      {/* Airport Selector */}
      <View style={styles.section}>
        <SingleInputSelector
          label="Select Airport"
          cities={cities}
          selectedCity={airport}
          onSelect={setAirport}
          dotColor="#000"
          placeholder="Select Airport"
        />
      </View>

      {/* Conditionally show Select City once Airport is selected */}
      {airport !== '' && (
        <View style={styles.section}>
          <SingleInputSelector
            label="Select City"
            cities={cities}
            selectedCity={city}
            onSelect={setCity}
            dotColor="#000"
            placeholder="Select City"
          />
        </View>
      )}

      <GetPrices navigateTo=''/>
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
  section: {
    marginBottom: scaleHeight(22),
  },
  title: {
    fontSize: scaleFont(20),
    fontWeight: '700',
    marginTop: scaleHeight(10),
    marginBottom: scaleHeight(20),
    color: '#111',
    textAlign: 'center',
  },
});
