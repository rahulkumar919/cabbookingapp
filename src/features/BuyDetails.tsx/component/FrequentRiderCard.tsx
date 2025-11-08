import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';

interface RiderPlanProps {
  title?: string;
  subTitle?: string;
  includedKm?: string; // e.g., '7250 km'
  extraFare?: string;  // e.g., '$10.2/km'
  onBuyNow?: () => void;
}

export default function FrequentRiderPlanCard({
  title = 'Frequent Rider Plan',
  subTitle = '₹200 on every ride',
  includedKm = '7250 km',
  extraFare = '$10.2/km',
  onBuyNow,
}: RiderPlanProps) {
  return (
    <View style={styles.container}>
      {/* Title */}
      <View style={styles.poster} >
              <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subTitle}</Text>
          {/* Buy Now Button */}
      <TouchableOpacity style={styles.buyNowButton} onPress={onBuyNow}>
        <Text style={styles.buyNowText}>Buy Now</Text>
      </TouchableOpacity>
      </View>


  

      {/* List Items */}
      <View style={styles.listContainer}>
        <View style={styles.row}>
          <Text style={styles.label}>Included in possible</Text>
          <Text style={styles.value}>{includedKm}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Extra Fare/Km</Text>
          <Text style={styles.value}>{extraFare}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Driver Charges</Text>
          <Text style={styles.value}>Included</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Fuel Charges</Text>
          <Text style={styles.value}>Included</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Night Charges</Text>
          <Text style={styles.value}>Included</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Toll and State Tax</Text>
          <Text style={styles.value}>Included</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E0E0E0',
    borderRadius: scaleWidth(12),
    borderWidth: 1,
    borderColor: '#BDBDBD',
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(16),
    // marginHorizontal: scaleWidth(16),
    // marginTop: scaleHeight(20),
  },
  title: {
    fontSize: scaleFont(20),
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: scaleHeight(6),
    color: '#000',
  },
  poster: {
    backgroundColor: 'white',
    borderWidth: scaleWidth(1),
    borderColor: customColors.main,
    borderRadius: scaleWidth(10)
  },
  subtitle: {
    fontSize: scaleFont(16),
    textAlign: 'center',
    color: '#000',
    marginBottom: scaleHeight(10),
  },
  buyNowButton: {
    backgroundColor: customColors.main,
    paddingHorizontal: scaleWidth(20),
    paddingVertical: scaleHeight(10),
    width: '100%'
  },
  buyNowText: {
    textAlign: 'center',
    color: '#000',
    fontWeight: '700',
    fontSize: scaleFont(16),
  },
  listContainer: {
    marginVertical: scaleHeight(16),
    gap: scaleHeight(12),
    marginHorizontal: scaleWidth(26),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // borderBottomWidth: 0.5,
    // borderBottomColor: '#C0C0C0',
    paddingVertical: scaleHeight(4),
  },
  // row2: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   // borderBottomWidth: 0.5,
  //   // borderBottomColor: '#C0C0C0',
  //   borderRadius: scaleWidth(30),
  //   backgroundColor: customColors.white,
  //   paddingVertical: scaleHeight(14),
  // },
  label: {
    fontSize: scaleFont(20),
    color: '#000',
    flex: 1,
  },
  value: {
    fontSize: scaleFont(20),
    color: '#000',
    textAlign: 'right',
  },
});
