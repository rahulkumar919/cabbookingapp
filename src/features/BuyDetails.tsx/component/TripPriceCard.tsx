import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import { FontAwesome5 } from '@expo/vector-icons';
import customColors from '@/shared/theme/style.constant';

interface TripPriceCardProps {
  oldPrice: string;
  newPrice: string;
  carImage?: any; // optional custom image
}

export default function TripPriceCard({ oldPrice, newPrice, carImage }: TripPriceCardProps) {
  return (
    <View style={styles.container}>
      {/* Car Image or Icon */}
      <View style={styles.carContainer}>
        {carImage ? (
          <Image source={carImage} style={styles.carImage} resizeMode="contain" />
        ) : (
          <FontAwesome5 name="car" size={scaleFont(60)} color="#000" />
        )}
      </View>

      {/* Price Strip */}
      <View style={styles.priceStrip}>
        <Text style={styles.newPrice}>{newPrice}</Text>
        <Text style={styles.oldPrice}>{oldPrice}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // backgroundColor: 'red',
    borderRadius: scaleWidth(12),
    alignItems: 'center',
    paddingTop: scaleHeight(20),
    width: '100%',
    alignSelf: 'center',
  },
  carContainer: {
    marginBottom: scaleHeight(10),
  },
  carImage: {
    width: scaleWidth(80),
    height: scaleHeight(80),
  },
  priceStrip: {
    flexDirection: 'row',
    backgroundColor: '#000',
    // borderRadius: scaleWidth(8),
    paddingHorizontal: scaleWidth(15),
    paddingVertical: scaleHeight(8),
    alignItems: 'center',
    justifyContent: 'center',
    gap: scaleWidth(10),
    width:'100%'
  },
  newPrice: {
    color: customColors.white, // yellow
    fontSize: scaleFont(22),
    fontWeight: '700',
  },
  oldPrice: {
    color: customColors.main,
    fontSize: scaleFont(22),
    textDecorationLine: 'line-through',
    // opacity: 0.7,
  },
});
