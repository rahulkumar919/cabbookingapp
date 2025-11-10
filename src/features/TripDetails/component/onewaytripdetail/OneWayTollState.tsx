// src/component/onewaytripdetail/OneWayTollState.tsx
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { scaleWidth } from '@/shared/theme/scaling.constant';
import CarCard from '@/components/CarCard';
import { CabOption } from '@/services/booking/searchCabs';
import { useNavigation, useRoute } from '@react-navigation/native';

type Props = { options: CabOption[] };

export default function OneWayTollState({ options }: Props) {
  const navigation = useNavigation<any>();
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

  if (!options?.length) return null;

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
               priceCurrent: `₹${fare.finalAmount}`,
              priceOld: fare.finalAmount > 0 ? `₹${fare.finalAmount * 2}` : undefined,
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
});