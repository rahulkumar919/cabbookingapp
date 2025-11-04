// src/component/roundtripdetail/BestPrice.tsx
import React from 'react';
import { ScrollView, StyleSheet, View, Text } from 'react-native';
import { scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import CarCard from '@/components/CarCard';
import { CabOption } from '@/services/booking/searchCabs';
import { useRoute } from '@react-navigation/native';

type Props = {
  options: CabOption[];
};

export default function BestPrice({ options }: Props) {
  const route = useRoute<any>();
  const { pickupDate, returnDate, fromCity, toCity } = route.params || {};

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const d = new Date(dateString);
    return d.toLocaleString('en-IN', {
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

  if (!options || options.length === 0) {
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
              model: `${opt.modelExamples}`,
              priceCurrent: `$${fare.baseFare}`,
              priceOld: fare.baseFare > 0 ? `₹${fare.baseFare * 2}` : undefined,
            }}
            pickupTime={pickupFormatted}
            returnTime={returnFormatted}
            fromCity={fromCity}
            toCity={toCity}
            navigationTargetConfirm="RoundTripBuyScreen"
            navigationTargetModify="RoundTripForm"
          />
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scaleWidth(16),
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});
