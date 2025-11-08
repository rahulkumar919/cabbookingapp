// src/screens/OneWayTripScreen.tsx
import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';

import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import HeaderSection from '@/components/Header';
import OneWayTripMain from '../component/onewaytripdetail/OneWayTripMain';
import { SearchCabsResponse } from '@/services/booking/searchCabs';
import customColors from '@/shared/theme/style.constant';
import ThemedView from '@/components/themed/ThemedView';

type Props = {
  route: {
    params?: {
      searchResult?: SearchCabsResponse;
      fromCity?: string;
      toCity?: string;
      pickupDate?: string;
    };
  };
};

export default function OneWayTripScreen({ route }: Props) {
  const { searchResult, fromCity, toCity, pickupDate } = route.params || {};

  const routeDisplay = fromCity && toCity ? `${fromCity} to ${toCity}` : 'Select cities';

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

  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <ThemedView style={styles.container}>
        <HeaderSection
          screen="OneWayTrip"
          countries={[routeDisplay]}
          time={timeDisplay}
          subtitle="One Way Trip"
        />
        {searchResult ? (
          <OneWayTripMain searchResult={searchResult} />
        ) : (
          <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ThemedView>No search results yet.</ThemedView>
          </ThemedView>
        )}
      </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: customColors.main, },
});