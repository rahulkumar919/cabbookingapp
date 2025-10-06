import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/theme/scaling.constant';

export default function LocalAirportTabs({
  activeSubTab,
  setActiveSubTab,
}: {
  activeSubTab: 'LocalRental' | 'AirportTransfer';
  setActiveSubTab: (tab: 'LocalRental' | 'AirportTransfer') => void;
}) {
  return (
    <View style={styles.subTabContainer}>
      <TouchableOpacity
        style={[styles.subTab, activeSubTab === 'LocalRental' && styles.activeSubTab]}
        onPress={() => setActiveSubTab('LocalRental')}
      >
        <Text
          style={[styles.subText, activeSubTab === 'LocalRental' && styles.activeText]}>
          Local Rental
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.subTab, activeSubTab === 'AirportTransfer' && styles.activeSubTab]}
        onPress={() => setActiveSubTab('AirportTransfer')}
      >
        <Text
          style={[styles.subText, activeSubTab === 'AirportTransfer' && styles.activeText]}>
          Airport Transfer
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  subTabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: scaleHeight(20),
  },
  subTab: {
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(25),
    backgroundColor: '#ddd',
    borderRadius: 8,
    marginHorizontal: scaleWidth(10),
  },
  activeSubTab: {
    backgroundColor: '#FFD700',
  },
  subText: {
    fontSize: scaleFont(16),
  },
  activeText: {
    fontWeight: '600',
  },
});
