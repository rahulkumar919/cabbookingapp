// BestPrice.tsx
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import CarCard from '@/components/CarCard';
import { cars4 } from '@/shared/utils/cities.utils';

interface Car {
  id: number;
  discount?: string;
  type?: string;
  name?: string;
  priceCurrent?: string;
  priceOld?: string;
}

export default function AirportTransferMain() {
  const handleConfirm = (car: Car) => {
    console.log('Confirmed car:', car.name);
  };

  return (
    <View style={styles.outerContainer}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.listContainer}>
          {cars4.map((car) => (
            <View key={car.id} style={styles.cardWrapper}>
              <CarCard
                car={car}
                navigationTargetConfirm="AirportTransferBuyScreen" // navigate on Confirm
                navigationTargetModify="Home"
    onConfirm={() => handleConfirm(car)}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: scaleWidth(45),
    borderTopRightRadius: scaleWidth(45),

    // shadow for container
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: scaleWidth(8),
    elevation: 5,

    overflow: 'hidden', // keeps rounded corners visible on Android
  },
  scrollContent: {
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleHeight(25), // space below the rounded edge
    paddingBottom: scaleHeight(20),
  },
  listContainer: {
    flexGrow: 1,
  },
  cardWrapper: {
    marginBottom: scaleHeight(15),
  },
});
