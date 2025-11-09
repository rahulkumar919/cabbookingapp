import React from 'react';
import { ScrollView, StyleSheet, View, Text } from 'react-native';
import { scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import CarCard from '@/components/CarCard';
import { CabOption } from '@/services/booking/searchCabs';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  AirportTransferBuyScreen: {
    selectedOption: CabOption;
    pickupDate: string;
    from: string;
    to: string;
    direction: string;
    type: string;
  };
};

type Props = {
  searchResult: { options: CabOption[] };
  from?: string;
  to?: string;
  pickupDate?: string;
  direction?: string;
  type?: string;
};

export default function AirportTransferMain({
  searchResult,
  from,
  to,
  pickupDate,
  direction,
  type,
}: Props) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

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
        <Text style={styles.emptyText}>No cabs available for this route</Text>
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
            return (
              <View key={idx} style={styles.cardWrapper}>
                <CarCard
                  car={{
                    type: opt.displayName,
                    model: opt.modelExamples?.join(', ') ?? '',
                    priceCurrent: `₹${fare.baseFare}`,
                    priceOld: fare.baseFare > 0 ? `₹${fare.baseFare * 2}` : undefined,
                  }}
                  pickupTime={pickupFormatted}
                  fromCity={from}
                  toCity={to}
                  extraInfo={`${fare.extraKmRate}/km | ${fare.extraHourRate}/hr`}
                  navigationTargetConfirm="AirportTransferBuyScreen"
                  navigationTargetModify="Home"
                  onConfirm={() => {
                    navigation.navigate('AirportTransferBuyScreen', {
                      selectedOption: opt,
                      pickupDate,
                      from,
                      to,
                      direction,
                      type,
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
<<<<<<< Updated upstream

    // shadow for container
=======
>>>>>>> Stashed changes
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
  },
  scrollContent: {
    paddingHorizontal: scaleWidth(16),
<<<<<<< Updated upstream
    paddingTop: scaleHeight(25), // 👈 space below the rounded edge
=======
    paddingTop: scaleHeight(25),
>>>>>>> Stashed changes
    paddingBottom: scaleHeight(20),
  },
  listContainer: { flexGrow: 1 },
  cardWrapper: { marginBottom: scaleHeight(15) },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: { fontSize: 16, color: '#666' },
});
