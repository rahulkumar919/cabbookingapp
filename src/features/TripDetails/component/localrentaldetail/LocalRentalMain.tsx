// src/component/localrentaldetail/LocalRentalMain.tsx
import React from 'react';
import { ScrollView, StyleSheet, View, Text } from 'react-native';
import { scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import CarCard from '@/components/CarCard';
import { CabOption } from '@/services/booking/searchCabs';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  LocalTripBuyScreen: {
    selectedOption: CabOption;
    pickupDate: string;
    pickupCity: string;
    selectedPackage: string;
    packageType: string;
  };
};

type Props = {
  searchResult: { options: CabOption[] };
};

export default function LocalRentalMain({ searchResult }: Props) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<any>();
  const { pickupDate, pickupCity, selectedPackage } = route.params || {};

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

  if (!searchResult?.options?.length) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No cabs available for this package</Text>
      </View>
    );
  }

  return (
    <View style={styles.outerContainer}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.listContainer}>
          {searchResult.options.map((opt, idx) => {
            const fare = opt.fareDetails;
            const pkg = fare.packageDetails;

            return (
              <View key={idx} style={styles.cardWrapper}>
                <CarCard
                  car={{
                    type: opt.displayName,
                    model: opt.modelExamples?.join(', ') ?? '',
                    priceCurrent: `₹${fare.baseFare}`,
                    priceOld: fare.baseFare > 0 ? `₹${fare.baseFare * 1.5}` : undefined,
                  }}
                  pickupTime={pickupFormatted}
                  fromCity={pickupCity}
                  toCity={pickupCity}
                  extraInfo={`${pkg?.hours} hrs / ${pkg?.km} km`}
                  navigationTargetConfirm="LocalTripBuyScreen"
                  navigationTargetModify="LocalRentalForm"
                  onConfirm={() => {
                    navigation.navigate('LocalTripBuyScreen', {
                      selectedOption: opt,
                      pickupDate,
                      pickupCity,
                      selectedPackage,
                      packageType: fare.bookingType,
                    });
                  }}
                />
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 45,
    borderTopRightRadius: 45,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
  },
  scrollContent: {
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleHeight(25),
    paddingBottom: scaleHeight(20),
  },
  listContainer: {
    flexGrow: 1,
  },
  cardWrapper: {
    marginBottom: scaleHeight(15),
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