// src/component/roundtripdetail/BestPrice.tsx
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import CarCard from '@/components/CarCard';
import { CabOption } from '@/services/booking/searchCabs';


type Props = {
  options: CabOption[];
};

export default function BestPrice({ options }: Props) {
  console.log('BestPrice options:', options); // Should now show full data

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
              subtitle: opt.modelExamples.slice(0, 2).join(' • '),
              priceCurrent: `$${fare.baseFare}`,
              model:`${opt.modelExamples}`,
              priceOld: fare.baseFare > 0 ? `₹${fare.baseFare *2}` : undefined,
              // discount: opt.savings || (fare.gstRate ? `${fare.gstRate} GST` : undefined),
              // discount: opt.savings || (fare.gstRate ? `${fare.gstRate} GST` : undefined),
              features: opt.features,
              capacity: `${opt.capacity.passengers} Seats • ${opt.capacity.luggage} Bags`,
              recommended: opt.recommended,
            }}
            navigationTargetConfirm="RoundTripBuyScreen"
            navigationTargetModify="RoundTripForm"
            onConfirm={() => {
              console.log('Selected:', opt.displayName, fare.finalAmount);
              // Later: pass full opt to booking
            }}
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