import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
<<<<<<< Updated upstream
import { ThemedView } from '@/components/themed';
=======
>>>>>>> Stashed changes
import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import HeaderSection from '@/components/Header';
import AirportTransferMain from '../component/airporttransportdetails/AirportTransferMain';
import { SearchCabsResponse } from '@/services/booking/searchCabs';
import customColors from '@/shared/theme/style.constant';
<<<<<<< Updated upstream
=======
import ThemedView from '@/components/themed/ThemedView';
>>>>>>> Stashed changes

type Props = {
  route: {
    params?: {
      searchResult?: SearchCabsResponse;
      from?: string;
      to?: string;
      pickupDate?: string;
      direction?: string;
      type?: string;
    };
  };
};

export default function AirportTransferTripScreen({ route }: Props) {
  const { searchResult, from, to, pickupDate, direction, type } = route.params || {};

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

  const timeDisplay = formatDate(pickupDate);
  const routeDisplay = from && to ? `${from} → ${to}` : 'Select Route';

  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <ThemedView style={styles.container}>
        <HeaderSection
          screen="AirportTransfer"
          countries={[routeDisplay]}
          time={timeDisplay}
          subtitle={direction || 'Airport Transfer'}
        />

        <View style={styles.listWrapper}>
          {searchResult ? (
            <AirportTransferMain
              searchResult={searchResult}
              from={from}
              to={to}
              pickupDate={pickupDate}
              direction={direction}
              type={type}
            />
          ) : null}
        </View>
      </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
<<<<<<< Updated upstream
  container: {
    flex: 1,
    backgroundColor:customColors.main, // yellowish background
  },
  listWrapper: {
    flex: 1,
    marginTop: 10, // adds space between header and car list
  },
=======
  container: { flex: 1, backgroundColor: customColors.main },
  listWrapper: { flex: 1, marginTop: 10 },
>>>>>>> Stashed changes
});
