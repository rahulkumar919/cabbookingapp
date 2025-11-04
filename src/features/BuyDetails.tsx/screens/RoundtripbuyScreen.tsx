// src/screens/RoundTripBuyScreen.tsx
import React from 'react';
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  ScrollView,
  View,
  Text,
} from 'react-native';
import { ThemedView } from '@/components/themed';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import loginpage from '@/assets/images/confirmationpage.png';
import BuyHeaderSection from '@/components/BuyHeader';
import TripPriceCard from '../component/TripPriceCard';
import FrequentRiderPlanCard from '../component/FrequentRiderCard';
import TermsAndDiscountSection from '../component/TermsAndDiscountSection';
import PaymentSummaryCard from '../component/PaymentSummaryCard';
import { useRoute } from '@react-navigation/native';

export default function RoundTripBuyScreen() {
  const route = useRoute<any>();
  const { carName, pickupTime, returnTime, fromCity, toCity } = route.params || {};

  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <ImageBackground source={loginpage} style={styles.background} resizeMode="cover">
        <ThemedView style={styles.container}>
          {/* Header */}
          <View style={styles.headerFixed}>
            <BuyHeaderSection
              screen="RoundTripBuyScreen"
              cars={carName || 'Car Selected'}
              subtitle="Round Trip"
            />
          </View>

          {/* Scrollable Content */}
          <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
             <View style={{ marginTop: 1 }}>
       
              <TripPriceCard oldPrice="$99,244" newPrice="$89,230" />
              <FrequentRiderPlanCard
                includedKm="7250 km"
                extraFare="$10.2/km"
                onBuyNow={() => alert('Plan Purchased!')}
              />
              <TermsAndDiscountSection onApplyCoupon={(c) => alert(`Applied: ${c}`)} />
              <PaymentSummaryCard
                amount={37203}
                onAddressChange={(val) => console.log('Address:', val)}
              />
            </View>
          </ScrollView>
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
  headerFixed: {},
  scrollContainer: {
    flex: 1,
  },
  tripText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 8,
  },
  timeText: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
});
