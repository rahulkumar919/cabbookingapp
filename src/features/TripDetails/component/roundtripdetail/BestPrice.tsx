// src/component/roundtripdetail/BestPrice.tsx
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  Text,

} from 'react-native';
import { scaleFont, scaleWidth } from '@/shared/theme/scaling.constant';
import CarCard from '@/components/CarCard';
import { CabOption } from '@/services/booking/searchCabs'; // ← Ensure correct import
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  RoundTripBuyScreen: {
    selectedOption: CabOption;
    pickupDate: string;
    returnDate: string;
    fromCity: string;
    toCity: string;
  };
};

type Props = { options: CabOption[] };

export default function BestPrice({ options }: Props) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<any>();
  const { pickupDate, returnDate, fromCity, toCity } = route.params || {};

  const formatDate = (d?: string) => {
    if (!d) return '';
    return new Date(d).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  const pickupFormatted = formatDate(pickupDate);
  const returnFormatted = formatDate(returnDate);

  if (!options?.length) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No cabs available for this route</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
{options.map((opt, idx) => {
  const fare = opt.fareDetails;

  return (
    <CarCard
      key={idx}
      car={{
        type: opt.displayName,
        model: opt.modelExamples?.join(', ') ?? '',
        priceCurrent: `₹${fare.baseFare}`,
        priceOld: fare.baseFare > 0 ? `₹${fare.baseFare * 2}` : undefined,
      }}
      pickupTime={pickupFormatted}
      returnTime={returnFormatted}
      fromCity={fromCity}
      toCity={toCity}
      navigationTargetConfirm="RoundTripBuyScreen"
      navigationTargetModify="Home"
      // NEW: Pass full cab data on confirm
      onConfirm={() => {
        navigation.navigate('RoundTripBuyScreen', {
          selectedOption: opt,           // ← Full object
          pickupDate,
          returnDate,
          fromCity,
          toCity,
        });
      }}
    />
  );
})}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: scaleWidth(16) },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: scaleWidth(20) },
  emptyText: { fontSize: scaleFont(16), color: '#666' },
});