// src/screens/RoundTripScreen.tsx
import React, { useState } from 'react';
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
      viaCities?: string[];
      includeTolls?: boolean;
    };
  };
};

export default function RoundTripScreen({ route }: Props) {
  const {
    searchResult,
    fromCity,
    toCity,
    pickupDate,
    returnDate,
    viaCities = [],
    includeTolls = true,
  } = route.params || {};

  const [currentResult, setCurrentResult] = useState(searchResult);

  const itineraryParts = [fromCity, ...viaCities, toCity].filter(Boolean);
  const routeDisplay = itineraryParts.length > 1 ? itineraryParts.join(' → ') : 'Select cities';

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  const timeDisplay = pickupDate && returnDate ? `${formatDate(pickupDate)} - ${formatDate(returnDate)}` : '';

  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <ThemedView style={styles.container}>
        <HeaderSection screen="RoundTrip" countries={[routeDisplay]} time={timeDisplay} subtitle="Round Trip" />
        {currentResult ? (
          <RoundTripMain
            searchResult={currentResult}
            fromCity={fromCity}
            toCity={toCity}
            pickupDate={pickupDate}
            returnDate={returnDate}
            viaCities={viaCities}
            includeTolls={includeTolls}
            onUpdateSearch={setCurrentResult}
          />
        ) : (
          <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ThemedText>No search results yet.</ThemedText>
          </ThemedView>
        )}
      </ThemedView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: customColors.main },
});