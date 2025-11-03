// src/component/roundtripdetail/BestPrice.tsx
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { scaleWidth } from '@/shared/theme/scaling.constant';
import CarCard from '@/components/CarCard';
import { CabOption } from '@/services/booking/searchCabs';


type Props = {
  options: CabOption[];
};

export default function BestPrice({ options }: Props) {
  const handleConfirm = (opt: CabOption) => {
    console.log('Confirmed:', opt.vehicleType);
    // Later: navigate to booking screen
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      {options.map((opt, idx) => (
        <CarCard
          key={idx}
          car={{
            id: idx,
            type: opt.vehicleType,
            priceCurrent: `₹${opt.totalFare}`,
            priceOld: opt.baseFare > opt.totalFare ? `₹${opt.baseFare + opt.gst}` : undefined,
            discount: opt.gst > 0 ? 'GST Included' : undefined,
          }}
          navigationTargetConfirm="RoundTripBuyScreen"
          navigationTargetModify="RoundTripForm"
          onConfirm={() => handleConfirm(opt)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: scaleWidth(16) },
});