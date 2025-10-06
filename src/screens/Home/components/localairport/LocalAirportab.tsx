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
          style={[
            styles.subText,
            activeSubTab === 'LocalRental' ? styles.activeText : styles.inactiveText,
          ]}
        >
          Local Rental
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.subTab, activeSubTab === 'AirportTransfer' && styles.activeSubTab]}
        onPress={() => setActiveSubTab('AirportTransfer')}
      >
        <Text
          style={[
            styles.subText,
            activeSubTab === 'AirportTransfer' ? styles.activeText : styles.inactiveText,
          ]}
        >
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
    backgroundColor: '#e0e0e0', // grey background
    borderRadius: scaleHeight(30),
    padding: scaleHeight(4),
  },
  subTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: scaleHeight(12),
    borderRadius: scaleHeight(30),
  },
  activeSubTab: {
    backgroundColor: '#000',
  },
  subText: {
    fontSize: scaleFont(16),
    fontWeight: '500',
  },
  activeText: {
    color: '#fdb813',
    fontWeight: '600',
  },
  inactiveText: {
    color: '#000',
  },
});
