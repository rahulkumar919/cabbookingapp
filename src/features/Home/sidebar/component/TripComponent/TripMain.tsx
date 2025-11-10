// src/component/TripComponent/TripMain.tsx
import React from 'react';
import { ScrollView, StyleSheet, ActivityIndicator, Text, View } from 'react-native';

import { scaleHeight, scaleWidth, scaleFont } from '@/shared/theme/scaling.constant';
import TripCard from './TripList';

import ThemedView from '@/components/themed/ThemedView';
import { Booking, BOOKING_TYPE_LABELS } from '@/services/booking/getBooking';

interface Props {
  bookings: Booking[];
  loading: boolean;
}

export default function TripMain({ bookings, loading }: Props) {
  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ffb300" />
        <Text style={styles.loadingText}>Loading your trips…</Text>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>

      <View style={{ height: scaleHeight(20) }} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        
        {bookings.length === 0 ? (
          <Text style={styles.empty}>No trips found</Text>
        ) : (
          bookings.map(booking => (
            <TripCard
              key={booking._id}
              trip={{
                id: booking.bookingId,
                tripType:
                  BOOKING_TYPE_LABELS[booking.bookingType] ||
                  booking.bookingType.replace('_', ' '),
                carType: `${booking.vehicleType} (AC) (4+1 seater)`,
                address: `${booking.pickupLocation.address} → ${booking.dropLocation.address}`,
                dateTime: new Date(booking.startDateTime).toLocaleString('en-GB', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                }),
                paymentStatus: booking.paymentId.status as 'PENDING' | 'COMPLETED' | 'FAILED',
                image: '',
              }}
            />
          ))
        )}
      </ScrollView>
    </ThemedView>
  );
}

/* ────── Styles ────── */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: scaleWidth(70),
    borderTopRightRadius: scaleWidth(70),
    marginTop: scaleHeight(40),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: scaleWidth(8),
    elevation: 5,
  },
  scrollContent: {
    paddingHorizontal: scaleWidth(24),
    paddingVertical: scaleHeight(30),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: scaleHeight(12),
    fontSize: scaleFont(16),
    color: '#555',
  },
  empty: {
    textAlign: 'center',
    marginTop: scaleHeight(40),
    fontSize: scaleFont(16),
    color: '#777',
  },
});