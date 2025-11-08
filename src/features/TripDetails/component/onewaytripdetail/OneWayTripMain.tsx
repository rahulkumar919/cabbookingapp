// src/component/onewaytripdetail/OneWayTripMain.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import OneWayTollState from './OneWayTollState';
import OneWayBestPrice from './OneWayBestPrice';
import { SearchCabsResponse } from '@/services/booking/searchCabs';

type Props = { searchResult: SearchCabsResponse };

export default function OneWayTripMain({ searchResult }: Props) {
  const [activeTab, setActiveTab] = useState<'BestPrice' | 'OneWayTollState'>('BestPrice');

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'BestPrice' && styles.activeTab]}
          onPress={() => setActiveTab('BestPrice')}
        >
          <Text style={[styles.tabText, activeTab === 'BestPrice' && styles.activeTabText]}>
            Best Price
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'OneWayTollState' && styles.activeTab]}
          onPress={() => setActiveTab('OneWayTollState')}
        >
          <Text style={[styles.tabText, activeTab === 'OneWayTollState' && styles.activeTabText]}>
            Toll, State Tax
          </Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: scaleHeight(20) }} />
      <ScrollView style={{ flex: 1 }}>
        {activeTab === 'BestPrice' ? (
          <OneWayBestPrice options={searchResult.options} />
        ) : (
          <OneWayTollState />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: scaleWidth(16),
    borderTopLeftRadius: scaleWidth(45),
    borderTopRightRadius: scaleWidth(45),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: scaleWidth(8),
    elevation: 5,
  },
  tabContainer: {
    marginTop: scaleHeight(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tab: {
    flex: 1,
    paddingVertical: scaleHeight(12),
    marginHorizontal: scaleWidth(5),
    borderRadius: scaleWidth(30),
    borderWidth: 1,
    borderColor: 'black',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  activeTab: { backgroundColor: customColors.main },
  tabText: { 
    color: 'grey', 
    fontWeight: 'bold',
    fontSize: scaleFont(14),
  },
  activeTabText: { 
    color: 'black',
    fontSize: scaleFont(14),
  },
});