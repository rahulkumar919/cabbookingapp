// BestPrice.tsx
import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import CarCard from '@/components/CarCard';

// Define the Car interface
interface Car {
  id: number;
  discount?: string;
  type?: string;
  name?: string;
  priceCurrent?: string;
  priceOld?: string;
}

export default function BestPrice() {
  // Typed state
  const [cars, setCars] = useState<Car[]>([
    {
      id: 1,
      discount: '10% Discount',
      type: 'HATCHBACK (AC) (4+1 seater)',
      name: 'Swift',
      priceCurrent: '$57,749.51',
      priceOld: '$64,166',
    },
    {
      id: 2,
      discount: '15% Discount',
      type: 'SEDAN (AC) (4+1 seater)',
      name: 'WagonR',
      priceCurrent: '$60,000',
      priceOld: '$70,000',
    },
    {
      id: 3,
      discount: '5% Discount',
      type: 'SUV (AC) (4+1 seater)',
      name: 'Creta',
      priceCurrent: '$80,500',
      priceOld: '$85,000',
    },
        {
      id: 4,
      discount: '10% Discount',
      type: 'HATCHBACK (AC) (4+1 seater)',
      name: 'Swift',
      priceCurrent: '$57,749.51',
      priceOld: '$64,166',
    },
    {
      id: 5,
      discount: '15% Discount',
      type: 'SEDAN (AC) (4+1 seater)',
      name: 'WagonR',
      priceCurrent: '$60,000',
      priceOld: '$70,000',
    },
    {
      id: 6,
      discount: '5% Discount',
      type: 'SUV (AC) (4+1 seater)',
      name: 'Creta',
      priceCurrent: '$80,500',
      priceOld: '$85,000',
    },
  ]);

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
      {cars.map((car) => (
        <CarCard
          key={car.id}
          car={car}
          onConfirm={() => handleConfirm(car)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(16),
  },
});
