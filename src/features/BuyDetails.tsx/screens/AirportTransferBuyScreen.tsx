import React from 'react';
import { ImageBackground, StatusBar, StyleSheet, ScrollView, View } from 'react-native';
import { ThemedView } from '@/components/themed';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';

import loginpage from '@/assets/images/Loginperfect.png';
import BuyHeaderSection from '@/components/BuyHeader';
import TripPriceCard from '../component/TripPriceCard';
import FrequentRiderPlanCard from '../component/FrequentRiderCard';
import TermsAndDiscountSection from '../component/TermsAndDiscountSection';
import PaymentSummaryCard from '../component/PaymentSummaryCard';
import customColors from '@/shared/theme/style.constant';

export default function AirportTransferBuyScreen() {
  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <ImageBackground source={loginpage} style={styles.background} resizeMode="cover">
        <ThemedView style={styles.container}>
          
          {/* Fixed Header */}
          <View style={styles.headerFixed}>
            <BuyHeaderSection
              screen="AirportTransferBuyScreen"
              cars={'Swift,WagonR or Similiar'}
              subtitle="Local"
            />
          </View>

          {/* Scrollable Content */}
          <ScrollView
            style={styles.scrollContainer}
            contentContainerStyle={{ }}
            showsVerticalScrollIndicator={false}
          >
            <View style={{ marginTop: 120 }}>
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
    // backgroundColor:'black'
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  headerFixed: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
backgroundColor:customColors.white,
  },
  scrollContainer: {
    flex: 1,
  },
});
