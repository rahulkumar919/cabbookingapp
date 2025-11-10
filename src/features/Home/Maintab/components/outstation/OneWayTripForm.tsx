// src/screens/OneWayForm.tsx
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Alert } from 'react-native';
import { scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import { useNavigation } from '@react-navigation/native';
import { searchCabs, SearchCabsPayload, SearchCabsResponse } from '@/services/booking/searchCabs';
import GetPrices from '../../utils/GetPrices';
import PickupDateTime from '../../utils/Pickupdatetime';
import CitySelector from './CitySelector';
import ThemedView from '@/components/themed/ThemedView';

type CityData = {
  fromCity: string;
  toCity: string;
  viaCities?: string[];
  fromCoordinates?: { lat: number; lng: number };
  toCoordinates?: { lat: number; lng: number };
  viaCoordinates?: { lat: number; lng: number }[];
};

const OneWayForm = () => {
  const navigation = useNavigation<any>();
  const [pickupDateTime, setPickupDateTime] = useState<Date>(new Date());
  const [cityData, setCityData] = useState<CityData>({ fromCity: '', toCity: '' });
  const [loading, setLoading] = useState(false); 

  const handleGetPrices = async () => {
    if (!cityData.fromCity || !cityData.toCity) {
      Alert.alert('Missing', 'Please select pickup and destination cities');
      return;
    }

    const payload: SearchCabsPayload = {
      from: cityData.fromCity,
      to: cityData.toCity,
      type: 'ONE_WAY',
      startDateTime: pickupDateTime.toISOString(),
      viaCities: cityData.viaCities?.filter(Boolean) || [],
      includeTolls: true,
      ...(cityData.fromCoordinates && { fromCoordinates: cityData.fromCoordinates }),
      ...(cityData.toCoordinates && { toCoordinates: cityData.toCoordinates }),
    };

    try {
      const result: SearchCabsResponse = await searchCabs(payload);
      navigation.navigate('OneWayTrip', {
        searchResult: result,
        fromCity: cityData.fromCity,
        toCity: cityData.toCity,
        pickupDate: pickupDateTime.toISOString(),
        viaCities: payload.viaCities,
        includeTolls: payload.includeTolls,
      });
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to fetch prices');
    }
    finally {
    setLoading(false);
  }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <ThemedView style={styles.container}>
        <PickupDateTime date={pickupDateTime} onDateChange={setPickupDateTime} />
        <CitySelector onCityDataChange={setCityData} />
<GetPrices text="Get Prices" onPress={handleGetPrices} loading={loading} />
      </ThemedView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, paddingBottom: scaleHeight(60) },
  container: { width: '100%', padding: scaleWidth(16), borderRadius: scaleWidth(12), gap: scaleHeight(40) },
});

export default OneWayForm;