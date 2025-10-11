// BestPrice.tsx
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { scaleWidth } from '@/shared/theme/scaling.constant';
import CarCard from '@/components/CarCard';
import {  cars2 } from '@/shared/utils/cities.utils';

// Define the Car interface
interface Car {
  id: number;
  discount?: string;
  type?: string;
  name?: string;
  priceCurrent?: string;
  priceOld?: string;
}

export default function OneWayTollState() {
  // Typed state


  // Typed parameter for handleConfirm
  const handleConfirm = (car: Car) => {
    console.log('Confirmed car:', car.name);
    // API integration can go here
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {cars2.map((car) => (
            <CarCard
                           car={car}
                           navigationTargetConfirm="OneWayBuyTripScreen"  // navigate on Confirm
                                   navigationTargetModify="Home"       
                             onConfirm={() => handleConfirm(car)}
                         />
              ))}
        
        


    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    // paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(16),
  },
});
