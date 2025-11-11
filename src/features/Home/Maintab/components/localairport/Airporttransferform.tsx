// src/screens/AirportTransferForm.tsx
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Alert } from 'react-native';
import { scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import PickupDateTime from '../../utils/Pickupdatetime';
import { InlineSingleSelect } from '../../utils/SingleSelect';
import { SingleInputSelector } from '../../utils/SIngleInputSelector';
import GetPrices from '../../utils/GetPrices';
import { useNavigation } from '@react-navigation/native';
import { searchCabs, SearchCabsPayload, SearchCabsResponse } from '@/services/booking/searchCabs';
import { items2 } from '@/shared/utils/singleselectinline.utils';

export default function AirportTransferForm() {
  const navigation = useNavigation<any>();

  const [pickupDateTime, setPickupDateTime] = useState<Date>(new Date());
  const [direction, setDirection] = useState<string>('To Airport');
  const [airport, setAirport] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [airportCoords, setAirportCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [cityCoords, setCityCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(false); 

  const directionToType: Record<string, string> = {
    'To Airport': 'AIRPORT_DROP',
    'From Airport': 'AIRPORT_PICKUP',
  };

  const handleGetPrices = async () => {
    // --- Required Field Checks ---
    if (!direction) {
      Alert.alert('Missing', 'Please select To/From Airport');
      return;
    }
    if (!airport) {
      Alert.alert('Missing', 'Please select airport');
      return;
    }
    if (!city) {
      Alert.alert('Missing', 'Please select city');
      return;
    }

    const type = directionToType[direction];
    if (!type) {
      Alert.alert('Error', 'Invalid direction selected');
      return;
    }

    // --- Determine "from" & "to" based on direction ---
    const isDrop = type === 'AIRPORT_DROP';
    const from = isDrop ? city : airport;
    const to = isDrop ? airport : city;
    const fromCoords = isDrop ? cityCoords : airportCoords;
    const toCoords = isDrop ? airportCoords : cityCoords;

    console.log('Direction:', direction);
    console.log('From:', from, '→ To:', to);
    console.log('From Coords:', fromCoords);
    console.log('To Coords:', toCoords);

    // --- Coordinate Validation ---
    if (
      !fromCoords ||
      !toCoords ||
      isNaN(fromCoords.lat) ||
      isNaN(fromCoords.lng) ||
      isNaN(toCoords.lat) ||
      isNaN(toCoords.lng)
    ) {
      Alert.alert('Invalid Coordinates', 'Please select valid locations with coordinates.');
      console.warn('Invalid coordinates detected:', { fromCoords, toCoords });
      return;
    }

    // --- Build Payload ---
    const payload: SearchCabsPayload = {
      from,
      to,
      type,
      startDateTime: pickupDateTime.toISOString(),
      fromCoordinates: fromCoords,
      toCoordinates: toCoords,
    };

    console.log('API Request Payload:', JSON.stringify(payload, null, 2));

    try {
      const result: SearchCabsResponse = await searchCabs(payload);
      console.log('✅ API Success! Search ID:', result.searchId);
      console.log('Options Count:', result.options.length);

      navigation.navigate('AirportTransferTrip', {
        searchResult: result,
        from,
        to,
        pickupDate: pickupDateTime.toISOString(),
        direction,
        type,
        fromCoords,
        toCoords,
      });
    } catch (e: any) {
      console.error('❌ API Error:', e.message || 'Unknown error');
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

      {/* To/From Airport */}
      {/* for dot selector */}
      
      <View style={styles.section}>
        <InlineSingleSelect
          label="Select To/From:"
          items={items2}
          selectedItem={direction}
          onSelect={(item) => {
            const name = typeof item === 'string' ? item : item.name;
            setDirection(name);
            console.log('Direction Selected:', name);
          }}
        />
      </View>

      {/* Airport Selector */}
      
      <View style={styles.section}>
        <SingleInputSelector
          label={direction === 'To Airport' ? 'To Airport' : 'From Airport'}
          selectedCity={airport}
          onSelect={({ city, coordinates }) => {
            setAirport(city);
            setAirportCoords(coordinates ?? null);

            console.log('Airport Selected:', city);
            if (coordinates) {
              console.log('Airport Coords:', `${coordinates.lat}, ${coordinates.lng}`);
            }
          }}
          dotColor="#000"
          placeholder="Select Airport"
        />
      </View>

      {/* City Selector (only after airport) */}
      {airport && (
        <View style={styles.section}>
          <SingleInputSelector
            label={direction === 'To Airport' ? 'From City' : 'To City'}
            selectedCity={city}
            onSelect={({ city, coordinates }) => {
              setCity(city);
              setCityCoords(coordinates ?? null);

              console.log('City Selected:', city);
              if (coordinates) {
                console.log('City Coords:', `${coordinates.lat}, ${coordinates.lng}`);
              }
            }}
            dotColor="#000"
            placeholder="Select City"
          />
        </View>
      )}

<GetPrices text="Get Prices" onPress={handleGetPrices} loading={loading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: scaleWidth(16) },
  scrollContent: { paddingBottom: scaleHeight(60) },
  section: { marginBottom: scaleHeight(22) },
});
