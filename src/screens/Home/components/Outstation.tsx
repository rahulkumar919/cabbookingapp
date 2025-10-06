import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { scaleHeight, scaleFont, scaleWidth } from '@/theme/scaling.constant';

export default function OutstationTabs({
  activeSubTab,
  setActiveSubTab,
}: {
  activeSubTab: string;
  setActiveSubTab: (tab: 'RoundTrip' | 'OneWay') => void;
}) {
  return (
    <View style={styles.subTabContainer}>
      <TouchableOpacity
        style={[styles.subTab, activeSubTab === 'RoundTrip' && styles.activeSubTab]}
        onPress={() => setActiveSubTab('RoundTrip')}
      >
        <Text style={[styles.subText, activeSubTab === 'RoundTrip' && styles.activeText]}>
          Round Trip
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.subTab, activeSubTab === 'OneWay' && styles.activeSubTab]}
        onPress={() => setActiveSubTab('OneWay')}
      >
        <Text style={[styles.subText, activeSubTab === 'OneWay' && styles.activeText]}>
          One Way Trip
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
