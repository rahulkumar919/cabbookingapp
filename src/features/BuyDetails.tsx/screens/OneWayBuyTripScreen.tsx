import React, { useState, useCallback } from 'react';
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  ScrollView,
  View,
  Text,
  Alert,
  ActivityIndicator,
} from 'react-native';

import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import loginpage from '@/assets/images/buyscrrenbackground.jpeg';
import BuyHeaderSection from '@/components/BuyHeader';
import TripPriceCard from '../component/TripPriceCard';
import FrequentRiderPlanCard from '../component/FrequentRiderCard';
import TermsAndDiscountSection from '../component/TermsAndDiscountSection';
import PaymentSummaryCard from '../component/PaymentSummaryCard';
import { useRoute, useNavigation } from '@react-navigation/native';
import {
  createBooking,
  CreateBookingPayload,
} from '@/services/booking/createBooking';
import { CabOption } from '@/services/booking/searchCabs';
import { scaleWidth } from '@/shared/theme/scaling.constant';
import PaymentMethodModal from '@/components/PaymentMethodModal'; // 🟢 Reusable Modal Component
import ThemedView from '@/components/themed/ThemedView';

export default function OneWayBuyTripScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { selectedOption, pickupDate, fromCity, toCity } = route.params || {};

  const [option] = useState<CabOption | null>(selectedOption ?? null);
  console.log('🎯 Selected Option →', option);
  const fare = option?.fareDetails;
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMethod, setLoadingMethod] = useState<
    'CASH' | 'RAZORPAY' | null
  >(null);

  // 🟢 Booking Creator with Razorpay / Cash
  const createBookingWithMethod = useCallback(
    async (paymentMethod: 'CASH' | 'RAZORPAY' | 'UPI',
          isAdvancePayment: boolean = false 
    ) => {
      if (!option || !fare) {
        Alert.alert('Error', 'No cab selected');
        return;
      }

      setLoading(true);
      setLoadingMethod(paymentMethod);

      try {
        const payload: CreateBookingPayload = {
          bookingType: 'ONE_WAY',
          pickupLocation: {
            city: fromCity,
            address: `${fromCity} City Center`,
          },
          dropLocation: { city: toCity, address: `${toCity} City Center` },
          startDateTime: pickupDate,
          vehicleType: option.vehicleType,
          passengerDetails: {
            name: 'Guest User',
            phone: '9999999999',
            email: 'guest@example.com',
          },
          fareDetails: {
            vehicleType: option.vehicleType,
            bookingType: 'ONE_WAY',
            baseFare: fare.baseFare,
            distance: fare.distance,
            perKmRate: fare.perKmRate,
            nightCharges: fare.nightCharges || 0,
            subtotal: fare.subtotal || fare.baseFare,
            gst: fare.gst,
            gstRate: fare.gstRate || '5%',
            totalFare: fare.totalFare || fare.finalAmount,
            finalAmount: fare.finalAmount,
            driverAllowance: 300,
          },
          paymentMethod,
          isAdvancePayment,
          specialRequests: ['AC must be working'],
          notes: 'Booked via mobile app',
        };

        const booking = await createBooking(payload);
        console.log('Booking response →', booking);

        if (paymentMethod === 'CASH') {
          Alert.alert(
            'Booking Confirmed ✅',
            'Please pay the driver at the end of your trip.'
          );
          navigation.navigate('BookingSuccessScreen', {
            bookingId: booking.bookingId,
          });
        } else {
          // 💳 Razorpay Flow
          const amountPaise = Math.round(
            booking.fareDetails?.finalAmount * 100
          );
          if (!amountPaise || amountPaise <= 0) {
            Alert.alert('Payment Error', 'Invalid amount.');
            return;
          }

          navigation.navigate('RazorpayWebViewScreen', {
            orderId: booking.orderId,
            bookingId: booking.bookingId,
            bookingDbId: booking.id,
            amount: amountPaise,
            currency: booking.currency || 'INR',
            prefill: booking.prefill || {
              name: 'Guest User',
              email: 'guest@example.com',
              contact: '9999999999',
            },
            razorpayKey: booking.razorpayKey,
          });
        }
      } catch (err: any) {
        Alert.alert('Booking Failed', err.message || 'Please try again');
      } finally {
        setLoading(false);
        setModalVisible(false);
      }
    },
    [option, fare, fromCity, toCity, pickupDate, navigation]
  );

  if (!option || !fare) {
    return (
      <SafeAreaWrapper>
        <Text style={{ padding: 20, textAlign: 'center' }}>
          No cab selected
        </Text>
      </SafeAreaWrapper>
    );
  }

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
          <View style={styles.headerFixed}>
            <BuyHeaderSection
              screen="OneWayBuyTripScreen"
              cars={`${option.modelExamples?.join(', ')} or Similar`}
              subtitle="One Way"
            />
          </View>

          <ScrollView
            style={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
            <View style={{ marginTop: scaleWidth(1) }}>
              <TripPriceCard
                oldPrice={`₹${fare.totalFare}`}
                newPrice={`₹${fare.baseFare}`}
              />
              <FrequentRiderPlanCard
                includedKm={`${fare.distance} km`}
                extraFare={`₹${fare.perKmRate}/km`}
                onBuyNow={() => setModalVisible(true)} // 🟢 Open Payment Modal
              />
              <TermsAndDiscountSection
                onApplyCoupon={(c) => Alert.alert('Coupon', c)}
              />
              <PaymentSummaryCard
   amount={fare?.advanceAmount}
                onAddressChange={console.log}
                onPaymentSelect={(method) => createBookingWithMethod(method, true)} // 🟢 Pass handler directly
              />
            </View>
          </ScrollView>
        </ThemedView>
      </ImageBackground>

      {/* 🟢 Reusable Payment Method Modal */}
      <PaymentMethodModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
  onSelectPayment={(method) => createBookingWithMethod(method, false)} 
        loading={loading}
        optionName={option?.displayName}
        finalAmount={fare?.baseFare}
      />
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1, width: '100%', height: '100%' },
  headerFixed: {},
  scrollContainer: { flex: 1 },
});
