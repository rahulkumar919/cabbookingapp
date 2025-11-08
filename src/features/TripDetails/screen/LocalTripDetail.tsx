// src/screens/LocalRentalTripScreen.tsx
import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';

import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import HeaderSection from '@/components/Header';
import LocalRentalMain from '../component/localrentaldetail/LocalRentalMain';
import { SearchCabsResponse } from '@/services/booking/searchCabs';
import customColors from '@/shared/theme/style.constant';
import ThemedView from '@/components/themed/ThemedView';

type Props = {
  route: {
    params?: {
      searchResult?: SearchCabsResponse;
      pickupCity?: string;
      pickupDate?: string;
      selectedPackage?: string;
    };
  };
};

export default function LocalRentalTripScreen({ route }: Props) {
  const { searchResult, pickupCity, pickupDate, selectedPackage } = route.params || {};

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
  const routeDisplay = pickupCity ? `${pickupCity} (Local)` : 'Select city';

  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <ThemedView style={styles.container}>
        <HeaderSection
          screen="LocalTrip"
          countries={[routeDisplay]}
          time={timeDisplay}
          subtitle={selectedPackage || 'Local Package'}
        />
        <View style={styles.listWrapper}>
          {searchResult ? <LocalRentalMain searchResult={searchResult} /> : <></>}
        </View>
      </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: customColors.main, },
  listWrapper: { flex: 1, marginTop: 10 },
});