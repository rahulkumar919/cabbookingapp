// src/component/onewaytripdetail/OneWayBestPrice.tsx
import React from 'react';
import { ScrollView, StyleSheet, View, Text } from 'react-native';
import { scaleFont, scaleWidth } from '@/shared/theme/scaling.constant';
import CarCard from '@/components/CarCard';
import { CabOption } from '@/services/booking/searchCabs';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  OneWayBuyTripScreen: {
    selectedOption: CabOption;
    pickupDate: string;
    fromCity: string;
    toCity: string;
  };
};

type Props = { options: CabOption[] };

export default function OneWayBestPrice({ options }: Props) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<any>();
  const { pickupDate, fromCity, toCity } = route.params || {};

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
            fromCity={fromCity}
            toCity={toCity}
            navigationTargetConfirm="OneWayBuyTripScreen"
            navigationTargetModify="Home"
            onConfirm={() => {
              navigation.navigate('OneWayBuyTripScreen', {
                selectedOption: opt,
                pickupDate,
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