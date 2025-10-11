import React from 'react';
import { ImageBackground, StatusBar, StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';

import loginpage from '@/assets/images/Loginperfect.png'
import BuyHeaderSection from '@/components/BuyHeader';
import TripPriceCard from '../component/TripPriceCard';
import FrequentRiderPlanCard from '../component/FrequentRiderCard';

export default function RoundTripBuyScreen() {
  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
       <ImageBackground
              source={loginpage}
              style={styles.background}
              resizeMode="cover"
            >
      <ThemedView style={styles.container}>
    <BuyHeaderSection
      
          screen="RoundTripBuyScreen"
          countries={['India']}
          time="10:30 AM - 6:00 PM"
          subtitle="Local"
        />
        <TripPriceCard oldPrice="$99,244" newPrice="$89,230" />
      <FrequentRiderPlanCard
  includedKm="7250 km"
  extraFare="$10.2/km"
  onBuyNow={() => alert('Plan Purchased!')}
/>


      </ThemedView>
      </ImageBackground>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

  },
    background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});
