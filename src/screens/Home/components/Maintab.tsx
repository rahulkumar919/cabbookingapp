import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { scaleHeight, scaleFont, scaleWidth } from '@/theme/scaling.constant';

export default function MainTabs({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (tab: 'Outstation' | 'Local/Airport') => void;
}) {
  return (
    <View style={styles.tabContainer}>
      <TouchableOpacity
        style={[styles.tab, activeTab === 'Outstation' && styles.activeTab]}
        onPress={() => setActiveTab('Outstation')}
      >
        <Text style={[styles.tabText, activeTab === 'Outstation' && styles.activeText]}>
          Outstation
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.tab, activeTab === 'Local/Airport' && styles.activeTab]}
        onPress={() => setActiveTab('Local/Airport')}
      >
        <Text style={[styles.tabText, activeTab === 'Local/Airport' && styles.activeText]}>
          Local / Airport
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: scaleHeight(20),
  },
  tab: {
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(30),
    borderRadius: 8,
    marginHorizontal: scaleWidth(10),
    backgroundColor: '#ddd',
  },
  activeTab: {
    backgroundColor: '#FFD700',
  },
  tabText: {
    fontSize: scaleFont(18),
    color: '#333',
  },
  activeText: {
    fontWeight: '600',
  },
});
