import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import { cities } from '@/shared/utils/cities.utils';
import { items2 } from '@/shared/utils/singleselectinline.utils';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import PickupDateTime from '../../utils/Pickupdatetime';
import { InlineSingleSelect } from '../../utils/SingleSelect';
import { SingleInputSelector } from '../../utils/SIngleInputSelector';
import GetPrices from '../../utils/GetPrices';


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

      <GetPrices navigateTo='AirportTransferTrip'/>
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
