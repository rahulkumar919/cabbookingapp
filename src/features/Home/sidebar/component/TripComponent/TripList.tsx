import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';

interface Trip {
  id?: string;
  tripType?: string;
  carType?: string;
  carName?: string;
  image?: string;
  address?: string;
  dateTime?: string;
  paymentStatus?: 'SUCCESS' | 'FAILED';
}

interface TripCardProps {
  trip: Trip;
}

export default function TripCard({ trip }: TripCardProps) {
  return (
    <View style={styles.container}>
      {/* Top Row */}
      <Text style={styles.tripIdText}>
        {trip.id || '1023846'} - {trip.tripType || 'One Way Trip'}
      </Text>

      {/* Content Row */}
      <View style={styles.row}>
        {/* Left side - Car Icon + Car Type */}
        <View style={styles.leftSection}>
          {trip.image ? (
            <Image
              source={{ uri: trip.image }}
              style={{ width: 60, height: 60, resizeMode: 'contain' }}
            />
          ) : (
            <Text style={{ fontSize: 40 }}>🚗</Text>
          )}
          <Text style={styles.carType}>
            {trip.carType || 'SEDAN (AC) (4+1 seater)'}
          </Text>
        </View>

        {/* Right side - Info */}
        <View style={styles.rightSection}>
          {/* <Text style={styles.carName}>{trip.carName || 'Swift Dzire'}</Text> */}
              <View style={styles.leftaddSection}>
                 <Text style={styles.address}>
            {trip.address || 'Noida, Uttar Pradesh'}
          </Text>
          <Text style={styles.dateTime}>
            {trip.dateTime || 'Oct 11, 2025, 06:00'}
          </Text>
              </View>
         
     
        </View>
      </View>

      {/* Underline */}

{/* Underline */}
<View style={styles.underline} />

<View style={styles.failed}>
  <Text style={styles.paymentLabel}>Payment</Text>
  <Text
    style={[
      styles.paymentStatus,
      {
        color:
          trip.paymentStatus === 'FAILED'
            ? 'red'
            : customColors.main,
      },
    ]}
  >
    {trip.paymentStatus || 'FAILED'}
  </Text>
</View>

<View style={styles.underline} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: scaleHeight(20),
    marginHorizontal: scaleWidth(10),
    backgroundColor: customColors.white,
  },
  tripIdText: {
    fontWeight: 'bold',
    fontSize: scaleFont(16),
    color: '#000',
    marginBottom: scaleHeight(8),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leftSection: {
    justifyContent: 'center',
    alignItems: 'center',
    width: scaleWidth(100),
  },
  carType: {
    fontSize: scaleFont(12),
    color: 'gray',
    textAlign: 'center',
    marginTop: scaleHeight(4),
  },
  failed: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: scaleHeight(8),
    paddingHorizontal: scaleWidth(4),
  },
  rightSection: {
    // flex: 1,
    justifyContent: 'flex-start',
  },
  leftaddSection: {
    // flex: 1,
    justifyContent: 'flex-end',
  },
  carName: {
    fontSize: scaleFont(18),
    fontWeight: 'bold',
    color: '#000',
  },
  address: {
    fontSize: scaleFont(14),
    color: '#555',
    marginTop: scaleHeight(4),
  },
  dateTime: {
    fontSize: scaleFont(14),
    color: '#555',
    marginTop: scaleHeight(4),
  },
  paymentStatus: {
    fontSize: scaleFont(16),
    fontWeight: 'bold',
    textAlign: 'right',
  },
  underline: {
    height: 1,
    backgroundColor: '#ccc',
    marginTop: scaleHeight(12),
  },
  paymentLabel: {
    fontSize: scaleFont(16),
    color: '#000',
    fontWeight: '500',
  },
});
