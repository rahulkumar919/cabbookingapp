import React, { useState, useCallback } from 'react';
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  ScrollView,
  View,
  Text,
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
import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '@/shared/theme/scaling.constant';
import PaymentMethodModal from '@/components/PaymentMethodModal'; // 🟢 Reusable Payment Modal
import ThemedView from '@/components/themed/ThemedView';

export default function LocalTripBuyScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const {
    selectedOption,
    pickupDate,
    pickupCity,
    selectedPackage,
    packageType,
  } = route.params || {};

  const [option] = useState<CabOption | null>(selectedOption ?? null);
  const fare = option?.fareDetails;
  const pkg = fare?.packageDetails;

  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMethod, setLoadingMethod] = useState<
    'CASH' | 'RAZORPAY' | null
  >(null);

  // 🟢 Create booking with selected payment method
  const createBookingWithMethod = useCallback(
    async (paymentMethod: 'CASH' | 'RAZORPAY' | 'UPI',          isAdvancePayment: boolean = false ) => {
      if (!option || !fare) return Alert.alert('Error', 'No cab selected');

      setLoading(true);
      setLoadingMethod(paymentMethod);

      try {
        const payload: CreateBookingPayload = {
          bookingType: packageType,
          pickupLocation: {
            city: pickupCity,
            address: `${pickupCity} City Center`,
          },
          dropLocation: {
            city: pickupCity,
            address: `${pickupCity} City Center`,
          },
          startDateTime: pickupDate,
          vehicleType: option.vehicleType,
          passengerDetails: {
            name: 'Guest User',
            phone: '9999999999',
            email: 'guest@example.com',
          },
          fareDetails: {
            vehicleType: option.vehicleType,
            bookingType: packageType,
            baseFare: fare.baseFare,
            packageDetails: pkg,
            extraKmRate: fare.extraKmRate,
            extraHourRate: fare.extraHourRate,
            subtotal: fare.subtotal,
            gst: fare.gst,
            gstRate: fare.gstRate,
            totalFare: fare.totalFare,
            finalAmount: fare.finalAmount,
            driverAllowance: 300,
          },
          paymentMethod,
          isAdvancePayment,
          specialRequests: ['AC must be working'],
          notes: 'Local package booking',
        };

        const booking = await createBooking(payload);
        console.log('Booking →', booking);

        if (paymentMethod === 'CASH') {
          Alert.alert(
            'Booking Confirmed ✅',
            'Please pay the driver after the trip.'
          );
          navigation.navigate('BookingSuccessScreen', {
            bookingId: booking.bookingId,
          });
        } else {
          // 💳 Razorpay Flow
          const amountPaise = Math.round(
            booking.fareDetails?.finalAmount * 100
          );
          if (!amountPaise || amountPaise <= 0)
            return Alert.alert('Payment Error', 'Invalid amount.');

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
    [option, fare, pkg, pickupCity, pickupDate, packageType, navigation]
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
              screen="LocalTripBuyScreen"
              cars={`${option.modelExamples?.join(', ')} or Similar`}
              subtitle={selectedPackage}
            />
          </View>

          <ScrollView
            style={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
            <View style={{ marginTop: scaleWidth(1) }}>
              <TripPriceCard
                oldPrice={`₹${fare.totalFare+300}`}
                newPrice={`₹${fare.baseFare}`}
              />
              <FrequentRiderPlanCard
                includedKm={`${pkg?.km} km`}
                extraFare={`₹${fare.extraKmRate}/km | ₹${fare.extraHourRate}/hr`}
                onBuyNow={() => setModalVisible(true)} // 🟢 Opens Razorpay / Cash Modal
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
  content: { padding: scaleWidth(16) },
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
    marginBottom: scaleHeight(12),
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
    width: '100%',
  },
  modalBtn: {
    flex: 1,
    paddingVertical: scaleHeight(14),
    borderRadius: scaleWidth(12),
    alignItems: 'center',
  },
  cancelBtn: { backgroundColor: '#e0e0e0' },
  buyBtn: { backgroundColor: '#1976d2' },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: scaleFont(16),
  },
});
