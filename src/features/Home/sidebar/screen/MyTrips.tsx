// src/screens/MyTripScreen.tsx
import React, { useEffect, useState, useCallback } from 'react';
import { StatusBar, StyleSheet, Text } from 'react-native';

import SafeAreaWrapper from '@/components/SafeAreaWrapper';
import BuyHeaderSection from '@/components/BuyHeader';
import { handleApiError } from '@/shared/utils/errorHandler.utils';
import customColors from '@/shared/theme/style.constant';
import ThemedView from '@/components/themed/ThemedView';
import { scaleWidth, scaleFont } from '@/shared/theme/scaling.constant';
import { Booking, getAllBookings, Pagination } from '@/services/booking/getBooking';
import TripMain from '../component/TripComponent/TripMain';

export default function MyTripScreen() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<Pagination | null>(null);

  const fetchBookings = useCallback(async (page = 1) => {
    try {
      if (page === 1) setLoading(true);
      else setLoadingMore(true);
      setError(null);

      const response = await getAllBookings({
        sortBy: '-createdAt',
        page,
        limit: 10,
      });

      if (page === 1) {
        setBookings(response.data);
      } else {
        setBookings(prev => [...prev, ...response.data]);
      }

      setPagination(response.pagination);
    } catch (err: any) {
      const friendly = handleApiError(err);
      setError(friendly);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings(1);
  }, [fetchBookings]);

  const loadMore = () => {
    if (!loadingMore && pagination?.hasNextPage) {
      fetchBookings((pagination?.currentPage || 1) + 1);
    }
  };

  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <ThemedView style={styles.container}>
        <BuyHeaderSection screen="MyTrip" cars="" subtitle="Local" />
        <TripMain
          bookings={bookings}
          loading={loading}
          loadingMore={loadingMore}
          onLoadMore={loadMore}
        />
      </ThemedView>

      {error && (
        <ThemedView style={styles.errorOverlay}>
          <Text style={styles.errorText}>{error}</Text>
        </ThemedView>
      )}
    </SafeAreaWrapper>
  );
}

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
