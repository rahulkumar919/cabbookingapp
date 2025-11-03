// src/screens/RoundTripScreen.tsx
import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { ThemedText, ThemedView } from '@/components/themed';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import HeaderSection from '@/components/Header';
import RoundTripMain from '../component/roundtripdetail/RoundTripMain';
import { SearchCabsResponse } from '@/services/booking/searchCabs';


type Props = {
  route: {
    params?: {
      searchResult?: SearchCabsResponse;
    };
  };
};

export default function RoundTripScreen({ route }: Props) {
  const searchResult = route.params?.searchResult;

  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <ThemedView style={styles.container}>
        <HeaderSection
          screen="RoundTrip"
          countries={['India', 'USA']}
          time="10:30 AM - 6:00 PM"
          subtitle="Round Trip"
        />
        {searchResult ? (
          <RoundTripMain searchResult={searchResult} />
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
  container: {
    flex: 1,
    backgroundColor: '#fdb813',
  },
});