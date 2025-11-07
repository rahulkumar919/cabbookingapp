import React, { useState, useCallback } from 'react';
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Modal from 'react-native-modal';
import { ThemedView } from '@/components/themed';
import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import loginpage from '@/assets/images/confirmationpage.png';
import BuyHeaderSection from '@/components/BuyHeader';
import TripPriceCard from '../component/TripPriceCard';
import FrequentRiderPlanCard from '../component/FrequentRiderCard';
import TermsAndDiscountSection from '../component/TermsAndDiscountSection';
import PaymentSummaryCard from '../component/PaymentSummaryCard';
import { useRoute, useNavigation } from '@react-navigation/native';
import { createBooking, CreateBookingPayload } from '@/services/booking/createBooking';
import { CabOption } from '@/services/booking/searchCabs';
import { scaleWidth } from '@/shared/theme/scaling.constant';

export default function RoundTripBuyScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const { selectedOption, pickupDate, returnDate, fromCity, toCity } = route.params || {};
  const [option] = useState<CabOption | null>(selectedOption ?? null);
  const fare = option?.fareDetails;

  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfirm = useCallback(async () => {
    if (!option || !fare) {
      Alert.alert('Error', 'No cab selected');
      return;
    }

    setLoading(true);
    try {
      const payload: CreateBookingPayload = {
        bookingType: 'ROUND_TRIP',
        pickupLocation: {
          city: fromCity,
          address: `${fromCity}`,
        },
        dropLocation: {
          city: toCity,
          address: `${toCity}`,
        },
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
        specialRequests: ['AC must be working'],
        notes: 'Booked via mobile app',
      };

      const booking = await createBooking(payload);
      console.log('Booking response:', booking);

      // Ensure amount and orderId are valid
      // const amountPaise = Math.round(booking.fareDetails?.finalAmount * 100);
      const amountPaise = Math.round(booking.fareDetails?.finalAmount * 100);
      const razorpayKey = booking.razorpayKey || 'rzp_test_T6t4cN2O1DkEbh'; // ✅ test key
      const orderId = booking.orderId || 'order_test123';

      if (!amountPaise || amountPaise <= 0) {
        Alert.alert('Payment Error', 'Invalid booking amount.');
        return;
      }

      navigation.navigate('RazorpayWebViewScreen', {
        orderId,
        bookingId: booking.bookingId,
          bookingDbId: booking.id, 
        amount: amountPaise,
        currency: booking.currency || 'INR',
        prefill: booking.prefill || {
          name: 'Guest User',
          email: 'guest@example.com',
          contact: '9999999999',
        },
        razorpayKey,
      });
    } catch (err: any) {
      Alert.alert('Booking Failed', err.message || 'Please try again');
    } finally {
      setLoading(false);
      setModalVisible(false);
    }
  }, [option, fare, fromCity, toCity, pickupDate, returnDate, navigation]);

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
              screen="RoundTripBuyScreen"
              cars={`${option.modelExamples?.join(', ')} or Similar`}
              subtitle="Round Trip"
            />
          </View>

          <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={{ marginTop: scaleWidth(1) }}>
              <TripPriceCard oldPrice={`₹${fare.totalFare}`} newPrice={`₹${fare.finalAmount}`} />
              <FrequentRiderPlanCard
                includedKm={`${fare.distance} km`}
                extraFare={`₹${fare.perKmRate}/km`}
                onBuyNow={() => setModalVisible(true)}
              />
              <TermsAndDiscountSection onApplyCoupon={(c) => Alert.alert('Coupon', c)} />
              <PaymentSummaryCard amount={fare.finalAmount} onAddressChange={console.log} />
            </View>
          </ScrollView>
        </ThemedView>
      </ImageBackground>

      <Modal
        isVisible={modalVisible}
        onBackdropPress={() => setModalVisible(false)}
        style={styles.modal}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Confirm Booking</Text>
          <Text style={styles.modalText}>
            {option.displayName}
            {'\n'}Total: ₹{fare.finalAmount}
          </Text>

          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[styles.modalBtn, styles.cancelBtn]}
              onPress={() => setModalVisible(false)}
              disabled={loading}
            >
              <Text style={{ color: '#000', fontWeight: '600' }}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modalBtn, styles.buyBtn]}
              onPress={handleConfirm}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.btnText}>Confirm & Pay</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1, width: '100%', height: '100%' },
  headerFixed: {},
  scrollContainer: { flex: 1 },
  modal: { justifyContent: 'center', margin: 0 },
  modalContent: {
    backgroundColor: '#fff',
    marginHorizontal: 30,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  modalText: { fontSize: 15, textAlign: 'center', marginBottom: 20, color: '#444' },
  modalButtons: { flexDirection: 'row', gap: 12, width: '100%' },
  modalBtn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  cancelBtn: { backgroundColor: '#e0e0e0' },
  buyBtn: { backgroundColor: '#1976d2' },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
