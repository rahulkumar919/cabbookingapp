// src/screens/MyTripScreen.tsx
import React, { useEffect, useState } from 'react';
import { StatusBar, StyleSheet } from 'react-native';

import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import BuyHeaderSection from '@/components/BuyHeader';


import { handleApiError } from '@/shared/utils/errorHandler.utils';
import { Booking, getMyBookings } from '@/services/booking/getBooking';
import TripMain from '../component/TripComponent/TripMain';
import customColors from '@/shared/theme/style.constant';
import ThemedView from '@/components/themed/ThemedView';
import { scaleWidth, scaleFont } from '@/shared/theme/scaling.constant';

export default function MyTripScreen() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ------------------------------------------------------------------
  // 1. Fetch bookings on mount
  // ------------------------------------------------------------------
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getMyBookings({
          // you can add filters here, e.g.
          // status: ['CONFIRMED','COMPLETED'],
          // page: 1, limit: 20,
        });
        setBookings(response.data);
        console.log(response,"---------------")
      } catch (err: any) {
        const friendly = handleApiError(err); // shows toast + returns message
        setError('friendly');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  // ------------------------------------------------------------------
  // 2. Render
  // ------------------------------------------------------------------
  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <ThemedView style={styles.container}>
        <BuyHeaderSection screen="MyTrip" cars="" subtitle="Local" />

        {/* Pass data down */}
        <TripMain bookings={bookings} loading={loading} />
      </ThemedView>

      {/* Optional global error UI */}
      {error && (
        <ThemedView style={styles.errorOverlay}>
          {/* You can replace with a toast component */}
          <Text style={styles.errorText}>{ error}</Text>
        </ThemedView>
      )}
    </SafeAreaWrapper>
  );
}

/* ────── Styles ────── */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: customColors.main,
  },
  errorOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(30),
  },
  errorText: {
    color: '#fff',
    fontSize: scaleFont(16),
    textAlign: 'center',
  },
});