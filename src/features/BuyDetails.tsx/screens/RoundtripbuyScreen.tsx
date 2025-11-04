// src/screens/RoundTripBuyScreen.tsx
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

  const {
    selectedOption,
    pickupDate,
    returnDate,
    fromCity,
    toCity,
  } = route.params || {};

  const [option] = useState<CabOption | null>(selectedOption ?? null);
  const fare = option?.fareDetails;
  const breakdown = fare?.breakdown;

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
          address: `${fromCity} City Center`,
        },
        dropLocation: {
          city: toCity,
          address: `${toCity} City Center`,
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
          driverAllowance: 300,
        },
        specialRequests: ['AC must be working'],
        notes: 'Booked via mobile app',
      };

      const booking = await createBooking(payload);
      console.log(booking,'---------')

      Alert.alert('Booking Confirmed!', `ID: ${booking.id}`, [
        { text: 'OK', onPress: () => navigation.replace('Home') },
      ]);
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
          {/* Header */}
          <View style={styles.headerFixed}>
            <BuyHeaderSection
              screen="RoundTripBuyScreen"
              cars={`${option.modelExamples?.join(', ')} or Similar`}
              subtitle="Round Trip"
            />
          </View>

          <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={{marginTop:scaleWidth(1)}}>

              {/* Price */}
              <TripPriceCard
                oldPrice={`₹${fare.totalFare}`}
                newPrice={`₹${fare.finalAmount}`}
              />

              {/* Night Charges */}
              {/* {fare.isNightTime && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Night Charges Applied</Text>
                  <Text style={styles.listItem}>• ₹{fare.nightCharges} (included)</Text>
                </View>
              )} */}

              {/* Fare Breakdown */}
              {/* {breakdown && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Fare Breakdown</Text>
                  <Text style={styles.listItem}>• {breakdown.calculation}</Text>
                  {fare.nightCharges > 0 && (
                    <Text style={styles.listItem}>• {breakdown.nightCharges}</Text>
                  )}
                  <Text style={styles.listItem}>• {breakdown.gst}</Text>
                  <Text style={styles.listItem}>• {breakdown.total}</Text>
                </View>
              )} */}

              {/* Trip Details */}
              {/* <View style={styles.section}>
                <Text style={styles.sectionTitle}>Trip Details</Text>
                <Text style={styles.listItem}>• Distance: {fare.distance} km</Text>
                <Text style={styles.listItem}>• Est. Time: {fare.estimatedTravelTime}</Text>
                <Text style={styles.listItem}>• Night Trip: {fare.isNightTime ? 'Yes' : 'No'}</Text>
              </View> */}

              {/* Inclusions */}
              {/* <View style={styles.section}>
                <Text style={styles.sectionTitle}>Inclusions</Text>
                {fare.inclusions.map((item, i) => (
                  <Text key={i} style={styles.listItem}>• {item}</Text>
                ))}
              </View> */}

              {/* Exclusions */}
              {/* <View style={styles.section}>
                <Text style={styles.sectionTitle}>Exclusions</Text>
                {fare.exclusions.map((item, i) => (
                  <Text key={i} style={styles.listItem}>• {item}</Text>
                ))}
              </View> */}

              {/* Frequent Rider Plan */}
              <FrequentRiderPlanCard
                includedKm={`${fare.distance} km`}
                extraFare={`₹${fare.perKmRate}/km`}
                onBuyNow={() => setModalVisible(true)}
              />

              <TermsAndDiscountSection onApplyCoupon={(c) => Alert.alert('Coupon', c)} />

              <PaymentSummaryCard
                amount={fare.finalAmount}
                onAddressChange={console.log}
              />
            </View>
          </ScrollView>
        </ThemedView>
      </ImageBackground>

      {/* Confirm Modal */}
      <Modal isVisible={modalVisible} onBackdropPress={() => setModalVisible(false)} style={styles.modal}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Confirm Booking</Text>
          <Text style={styles.modalText}>
            {option.displayName}{'\n'}
            Total: ₹{fare.finalAmount}
          </Text>

          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[styles.modalBtn, styles.cancelBtn]}
              onPress={() => setModalVisible(false)}
              disabled={loading}
            >
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modalBtn, styles.buyBtn]}
              onPress={handleConfirm}
              disabled={loading}
            >
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Confirm & Pay</Text>}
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
  content: { padding: 16 },

  section: { marginVertical: 12 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 6, color: '#333' },
  listItem: { fontSize: 14, color: '#444', marginLeft: 8, marginBottom: 2 },

  modal: { justifyContent: 'center', margin: 0 },
  modalContent: { backgroundColor: '#fff', marginHorizontal: 30, borderRadius: 16, padding: 24, alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  modalText: { fontSize: 15, textAlign: 'center', marginBottom: 20, color: '#444' },
  modalButtons: { flexDirection: 'row', gap: 12, width: '100%' },
  modalBtn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  cancelBtn: { backgroundColor: '#e0e0e0' },
  buyBtn: { backgroundColor: '#1976d2' },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});