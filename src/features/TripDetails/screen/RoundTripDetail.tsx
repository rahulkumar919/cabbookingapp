// src/screens/RoundTripScreen.tsx
import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';

import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import HeaderSection from '@/components/Header';
import RoundTripMain from '../component/roundtripdetail/RoundTripMain';
import { SearchCabsResponse } from '@/services/booking/searchCabs';
import customColors from '@/shared/theme/style.constant';
import ThemedView from '@/components/themed/ThemedView';
import ThemedText from '@/components/themed/ThemedText';

type Props = {
  route: {
    params?: {
      searchResult?: SearchCabsResponse;
      fromCity?: string;
      toCity?: string;
      pickupDate?: string;
      returnDate?: string;
    };
  };
};

export default function RoundTripScreen({ route }: Props) {
  const { searchResult, fromCity, toCity, pickupDate, returnDate } = route.params || {};

  // 🧠 Build readable route string
  const routeDisplay =
    fromCity && toCity
      ? `${fromCity} → ${toCity} → ${fromCity}`
      : 'Select cities';

  // 🧠 Format readable time string
  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  const pickupFormatted = formatDate(pickupDate);
  const returnFormatted = formatDate(returnDate);
  const timeDisplay =
    pickupFormatted && returnFormatted
      ? `${pickupFormatted} - ${returnFormatted}`
      : '';

  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <ThemedView style={styles.container}>
        <HeaderSection
          screen="RoundTrip"
          countries={[routeDisplay]}
          time={timeDisplay}
          subtitle="Round Trip"
        />

        {searchResult ? (
          <RoundTripMain searchResult={searchResult} />
        ) : (
          <ThemedView
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
          >
            <ThemedText>No search results yet.</ThemedText>
          </ThemedView>
        )}
      </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: customColors.main,
  },
});
