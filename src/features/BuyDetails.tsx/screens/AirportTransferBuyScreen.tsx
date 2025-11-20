import React, { useState, useCallback } from 'react';
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  ScrollView,
  View,
  Alert,
  Text,
} from 'react-native';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import loginpage from '@/assets/images/buyscrrenbackground.jpeg';
import BuyHeaderSection from '@/components/BuyHeader';
import TripPriceCard from '../component/TripPriceCard';
import FrequentRiderPlanCard from '../component/FrequentRiderCard';
import TermsAndDiscountSection from '../component/TermsAndDiscountSection';
import PaymentSummaryCard from '../component/PaymentSummaryCard';
import { useRoute, useNavigation } from '@react-navigation/native';
import { createBooking, CreateBookingPayload } from '@/services/booking/createBooking';
import { CabOption } from '@/services/booking/searchCabs';
import PaymentMethodModal from '@/components/PaymentMethodModal';
import ThemedView from '@/components/themed/ThemedView';

export default function AirportTransferBuyScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { selectedOption, pickupDate, from, to, direction, type } = route.params || {};

  const [option] = useState<CabOption | null>(selectedOption ?? null);
  const fare = option?.fareDetails;

  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);

const createBookingWithMethod = useCallback(
  async (paymentMethod: 'CASH' | 'RAZORPAY'|'UPI',          isAdvancePayment: boolean = false ) => {
    if (!option || !fare)
      return Alert.alert('Error', 'No cab selected');

    setLoading(true);

    try {
      // Dynamically infer booking type from direction
      const isPickup = direction?.toLowerCase().includes('pickup') || direction?.toLowerCase().includes('from airport');
      const bookingType = isPickup ? 'AIRPORT_PICKUP' : 'AIRPORT_DROP';

      // Smart location assignment
      const pickupLocation = isPickup
        ? {
            city: from || 'Delhi',
            address: 'Indira Gandhi International Airport, Terminal 3',
          }
        : {
            city: from || 'Noida',
            address: `${from || 'Pickup Location'}`,
          };

      const dropLocation = isPickup
        ? {
            city: to || 'Gurgaon',
            address: `${to || 'Destination Address'}`,
          }
        : {
            city: to || 'Delhi',
            address: 'Indira Gandhi International Airport, Terminal 1',
          };

      // Passenger details (you can replace with logged-in user info)
      const passengerDetails = {
        name: bookingType === 'AIRPORT_PICKUP' ? 'Ananya Iyer' : 'Ravi Mehta',
        phone: bookingType === 'AIRPORT_PICKUP' ? '7890123456' : '9871234560',
        email: bookingType === 'AIRPORT_PICKUP' ? 'ananya@gmail.com' : 'guest@example.com',
      };

      // Extra fields based on type
      const specialRequests =
        bookingType === 'AIRPORT_PICKUP'
          ? ['Flight tracking', 'Meet & Greet']
          : ['Extra luggage space'];

      const notes =
        bookingType === 'AIRPORT_PICKUP'
          ? 'Flight AI 101, arriving 10:30 PM'
          : 'Early morning flight at 6 AM';

      // Final payload
      const payload: CreateBookingPayload = {
        bookingType,
        pickupLocation,
        dropLocation,
        startDateTime: pickupDate,
        vehicleType: option.vehicleType || 'SEDAN',
        passengerDetails,
        fareDetails: {
          ...fare,
          vehicleType: option.vehicleType,
          bookingType,
        },
        specialRequests,
        notes,
        paymentMethod,
        isAdvancePayment
      };

      console.log('🔹 Booking Payload →', payload);

      const booking = await createBooking(payload);
      console.log('✅ Booking Created →', booking);

      if (paymentMethod === 'CASH') {
        Alert.alert('Booking Confirmed ✅', 'Please pay the driver after the trip.');
        navigation.navigate('BookingSuccessScreen', { bookingId: booking.bookingId });
      } else {
        navigation.navigate('RazorpayWebViewScreen', {
          orderId: booking.orderId,
          bookingId: booking.bookingId,
          bookingDbId: booking.id,
          amount: Math.round(booking.fareDetails?.finalAmount * 100),
          currency: booking.currency || 'INR',
          prefill: booking.prefill || {
            name: passengerDetails.name,
            email: passengerDetails.email,
            contact: passengerDetails.phone,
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
  [option, fare, from, to, pickupDate, direction, type, navigation]
);


  if (!option || !fare) {
    return (
      <SafeAreaWrapper>
        <Text style={{ padding: 20, textAlign: 'center' }}>No cab selected</Text>
      </SafeAreaWrapper>
    );
  }

  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <ImageBackground source={loginpage} style={styles.background} resizeMode="cover">
        <ThemedView style={styles.container}>
          <View style={styles.headerFixed}>
            <BuyHeaderSection
              screen="AirportTransferBuyScreen"
              cars={`${option.modelExamples?.join(', ')} or Similar`}
              subtitle={direction || 'Airport Transfer'}
            />
          </View>

          <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={{ marginTop: 1 }}>
              <TripPriceCard
                oldPrice={`₹${fare.totalFare+450}`}
                newPrice={`₹${fare.baseFare}`}
              />
<FrequentRiderPlanCard
  includedKm={`${fare.distance} km`}
  extraFare={
    fare.fareDetails?.exclusions?.find(item => item.toLowerCase().includes("extra km"))
  }
  onBuyNow={() => setModalVisible(true)}
/>


              <TermsAndDiscountSection onApplyCoupon={(c) => Alert.alert('Coupon', c)} />
    <PaymentSummaryCard
  amount={fare?.advanceAmount}
     onAddressChange={console.log}
  onPaymentSelect={(method) => createBookingWithMethod(method, true)} // 🟢 Pass handler directly
   />
            </View>
          </ScrollView>
        </ThemedView>
      </ImageBackground>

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
