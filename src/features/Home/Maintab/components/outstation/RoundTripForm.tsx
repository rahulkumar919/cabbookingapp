// src/screens/RoundTripForm.tsx
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Alert } from 'react-native';
import { ThemedView } from '@/components/themed';
import { scaleHeight } from '@/shared/theme/scaling.constant';
import { useNavigation } from '@react-navigation/native';
import { searchCabs, SearchCabsPayload, SearchCabsResponse } from '@/services/booking/searchCabs';
import GetPrices from '../../utils/GetPrices';
import PickupDateTime from '../../utils/Pickupdatetime';
import ReturnDate from '../../utils/Returndate';
import CitySelector from './CitySelector';

const RoundTripForm = () => {
  const navigation = useNavigation<any>();

  // ----- 1. Dates -----
  const [pickupDateTime, setPickupDateTime] = useState<Date>(new Date());
  const [returnDate, setReturnDate] = useState<Date>(new Date());

  // ----- 2. City data (from CitySelector) -----
  const [cityData, setCityData] = useState<{
    fromCity: string;
    toCity: string;
    fromCoordinates?: { lat: number; lng: number };
    toCoordinates?: { lat: number; lng: number };
  }>({ fromCity: '', toCity: '' });

  // ----- 3. Get Prices handler -----
const handleGetPrices = async () => {
  if (!cityData.fromCity || !cityData.toCity) {
    Alert.alert('Missing', 'Please select pickup and destination cities');
    return;
  }

  const payload: SearchCabsPayload = {
    from: cityData.fromCity,
    to: cityData.toCity,
    type: 'ROUND_TRIP',
    startDateTime: pickupDateTime.toISOString(),
    ...(cityData.fromCoordinates && { fromCoordinates: cityData.fromCoordinates }),
    ...(cityData.toCoordinates && { toCoordinates: cityData.toCoordinates }),
  };

  try {
    const result: SearchCabsResponse = await searchCabs(payload);

    // ✅ Pass extra info for header
    navigation.navigate('RoundTrip', {
      searchResult: result,
      fromCity: cityData.fromCity,
      toCity: cityData.toCity,
      pickupDate: pickupDateTime.toISOString(),
      returnDate: returnDate.toISOString(),
    });
  } catch (e: any) {
    Alert.alert('Error', e.message || 'Failed to fetch prices');
  }
};


  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <ThemedView style={styles.container}>
      // inside RoundTripForm.tsx
<PickupDateTime date={pickupDateTime} onDateChange={setPickupDateTime} />
<ReturnDate     date={returnDate}     onDateChange={setReturnDate} />
        <CitySelector onCityDataChange={setCityData} />
        <GetPrices text="Get Prices" onPress={handleGetPrices} />
      </ThemedView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, paddingBottom: scaleHeight(60) },
  container: {
    width: '100%',
    padding: scaleHeight(16),
    borderRadius: scaleHeight(12),
    gap: scaleHeight(40),
  },
});

export default RoundTripForm;