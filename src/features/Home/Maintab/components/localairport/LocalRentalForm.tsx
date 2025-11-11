// src/screens/LocalRentalForm.tsx
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Alert } from 'react-native';
import { scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import GetPrices from '../../utils/GetPrices';
import PickupDateTime from '../../utils/Pickupdatetime';
import { SingleInputSelector } from '../../utils/SIngleInputSelector';
import { InlineSingleSelect } from '../../utils/SingleSelect';
import { useNavigation } from '@react-navigation/native';
import { searchCabs, SearchCabsPayload, SearchCabsResponse } from '@/services/booking/searchCabs';
import { items3 } from '@/shared/utils/singleselectinline.utils';

export default function LocalRentalForm() {
  const navigation = useNavigation<any>();

  // ----- Date -----
  const [pickupDateTime, setPickupDateTime] = useState<Date>(new Date());

  // ----- City + Coordinates -----
  const [pickupCity, setPickupCity] = useState('');
  const [loading, setLoading] = useState(false); 
  const [pickupCoords, setPickupCoords] = useState<{ lat: number; lng: number } | null>(null);

  // ----- Package -----
  const [selectedPackage, setSelectedPackage] = useState<string>('2 Hours,20 Km');

  // FIXED: Match `name` from `items3` objects
  const packageToType: Record<string, string> = {
    '2 Hours,20 Km': 'LOCAL_2_20',
    '4 Hours,40 Km': 'LOCAL_4_40',
    '8 Hours,80 Km': 'LOCAL_8_80',
    '12 Hours,120 Km': 'LOCAL_12_120',
  };

  const handleGetPrices = async () => {
    if (!pickupCity) {
      Alert.alert('Missing', 'Please select pickup city');
      return;
    }
    if (!selectedPackage) {
      Alert.alert('Missing', 'Please select a package');
      return;
    }

    const type = packageToType[selectedPackage];
    if (!type) {
      console.error('Invalid package selected:', selectedPackage);
      Alert.alert('Error', 'Invalid package selected. Please choose again.');
      return;
    }

    // LOG: Selected Package
    console.log('Selected Package:', selectedPackage);
    console.log('Backend Type:', type);

    // LOG: Selected City + Coordinates
    console.log('Selected City:', pickupCity);
    console.log('Coordinates:', pickupCoords ? `${pickupCoords.lat}, ${pickupCoords.lng}` : 'Not available');

    const payload: SearchCabsPayload = {
      from: pickupCity,
      to: pickupCity,
      type,
      startDateTime: pickupDateTime.toISOString(),
      ...(pickupCoords && { fromCoordinates: pickupCoords }),
    };

    // LOG: API Request Payload
    console.log('API Request Payload:', JSON.stringify(payload, null, 2));

    try {
      const result: SearchCabsResponse = await searchCabs(payload);

      // LOG: API Success
      console.log('API Success! Search ID:', result.searchId);
      console.log('Available Options:', result.options.length);

      navigation.navigate('LocalRentalTrip', {
        searchResult: result,
        pickupCity,
        pickupDate: pickupDateTime.toISOString(),
        selectedPackage,
        packageType: type,
        pickupCoords,
      });
    } catch (e: any) {
      // LOG: API Error
      console.error('API Error:', e.message || 'Unknown error');
      console.error('Full Error:', e);
      Alert.alert('Error', e.message || 'Failed to fetch prices');
    }
    finally {
    setLoading(false);
  }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Pickup Date & Time */}
      <View style={styles.section}>
        <PickupDateTime date={pickupDateTime} onDateChange={setPickupDateTime} />
      </View>

      {/* Pickup City Selector */}
      <View style={styles.section}>
        <SingleInputSelector
          label="From"
          selectedCity={pickupCity}
          onSelect={({ city, coordinates }) => {
            setPickupCity(city);
            setPickupCoords(coordinates ?? null);

            console.log('City Selected:', city);
            if (coordinates) {
              console.log('Coordinates:', `${coordinates.lat}, ${coordinates.lng}`);
            }
          }}
          dotColor="#000000"
          placeholder="Pickup City"
        />
      </View>

      {/* Package Selection */}
      <View style={styles.section}>
        <InlineSingleSelect
          label="Select Package:"
          items={items3}
          selectedItem={selectedPackage}
          onSelect={(item) => {
            const name = typeof item === 'string' ? item : item.name;
            setSelectedPackage(name);
            console.log('Package Selected:', name);
          }}
        />
      </View>

<GetPrices text="Get Prices" onPress={handleGetPrices} loading={loading} />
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
});