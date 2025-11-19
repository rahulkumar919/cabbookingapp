import React, { useState, useCallback } from 'react';
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  ScrollView,

  Alert,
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
import PaymentMethodModal from '@/components/PaymentMethodModal'; // 🟢 Import reusable modal
import ThemedView from '@/components/themed/ThemedView';
import { scaleWidth, scaleFont, scaleHeight } from '@/shared/theme/scaling.constant';

export default function RoundTripBuyScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { selectedOption, pickupDate, returnDate, fromCity, toCity } =
    route.params || {};

  const [option] = useState<CabOption | null>(selectedOption ?? null);
  console.log('🎯 Selected Option →', option);
  const fare = option?.fareDetails;
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMethod, setLoadingMethod] = useState<'CASH' | 'RAZORPAY' | null>(
    null
  );

  // 🟢 Reusable booking creator
  const createBookingWithMethod = useCallback(
    async (paymentMethod: 'CASH' | 'RAZORPAY'|'UPI') => {
      if (!option || !fare) {
        Alert.alert('Error', 'No cab selected');
        return;
      }
      setLoadingMethod(paymentMethod);
      setLoading(true);
      try {
        const payload: CreateBookingPayload = {
          bookingType: 'ROUND_TRIP',
          pickupLocation: { city: fromCity, address: fromCity },
          dropLocation: { city: toCity, address: toCity },
          startDateTime: pickupDate,
          endDateTime: returnDate,
          vehicleType: option.vehicleType,
          passengerDetails: {
            name: 'Guest User',
            phone: '9999999999',
            email: 'guest@example.com',
          },
          fareDetails: {
            vehicleType: option.vehicleType,
            bookingType: 'ROUND_TRIP',
            baseFare: fare.baseFare,
            distance: fare.distance,
            perKmRate: fare.perKmRate,
            nightCharges: fare.nightCharges || 0,
            subtotal: fare.subtotal || fare.baseFare,
            gst: fare.gst,
            gstRate: fare.gstRate || '5%',
            totalFare: fare.totalFare || fare.finalAmount,
            finalAmount: fare.finalAmount,
          },
            advanceBooking: true,
          paymentMethod,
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
          // navigation.navigate('BookingSuccessScreen', {
          //   bookingId: booking.bookingId,
          // });
        } else {
          // const amountPaise = Math.round(booking.fareDetails?.finalAmount * 100);
          const amountPaise = Math.round(booking.fareDetails?.finalAmount * 100);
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
    [option, fare, fromCity, toCity, pickupDate, returnDate, navigation]
  );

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
            cars={`${option?.modelExamples?.join(', ')} or Similar`}
            subtitle="Round Trip"
          />

          <ScrollView showsVerticalScrollIndicator={false}>
            <TripPriceCard
              oldPrice={`₹${fare?.totalFare}`}
              newPrice={`₹${fare?.baseFare}`}
            />
   <FrequentRiderPlanCard
  includedKm={`${fare?.distance ? Math.ceil(fare.distance / 50) * 50 : 0} km`}
  extraFare={`₹${fare?.perKmRate}/km`}
  onBuyNow={() => setModalVisible(true)}
/>

            <TermsAndDiscountSection
              onApplyCoupon={(c) => Alert.alert('Coupon', c)}
            />
    <PaymentSummaryCard
  amount={fare.finalAmount}
  onAddressChange={console.log}
  onPaymentSelect={createBookingWithMethod} // 🟢 Pass handler directly
/>

          </ScrollView>
        </ThemedView>
      </ImageBackground>

      {/* 🟢 Reusable Payment Modal */}
      <PaymentMethodModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSelectPayment={createBookingWithMethod}
        loading={loading}
        optionName={option?.displayName}
        finalAmount={fare?.baseFare}
      />
    </SafeAreaWrapper>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1 },
  modal: { justifyContent: 'center', margin: 0 },
  modalContent: {
    backgroundColor: '#fff',
    marginHorizontal: scaleWidth(30),
    borderRadius: scaleWidth(16),
    padding: scaleWidth(24),
    alignItems: 'center',
  },
  modalTitle: { 
    fontSize: scaleFont(20), 
    fontWeight: 'bold', 
    marginBottom: scaleHeight(12) 
  },
  modalText: {
    fontSize: scaleFont(15),
    textAlign: 'center',
    marginBottom: scaleHeight(20),
    color: '#444',
  },
  modalButtons: { 
    flexDirection: 'row', 
    gap: scaleWidth(12), 
    width: '100%' 
  },
  modalBtn: {
    flex: 1,
    paddingVertical: scaleHeight(14),
    borderRadius: scaleWidth(12),
    alignItems: 'center',
  },
  cashBtn: { backgroundColor: '#f1f1f1' },
  onlineBtn: { backgroundColor: '#1976d2' },
  btnText: { 
    color: '#fff', 
    fontWeight: '600', 
    fontSize: scaleFont(16) 
  },
});
