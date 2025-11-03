// src/component/roundtripdetail/RoundTripMain.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import BestPrice from './BestPrice';
import TollState from './TollState';
import { scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import { SearchCabsResponse } from '@/services/booking/searchCabs';


type Props = {
  searchResult: SearchCabsResponse;
};

export default function RoundTripMain({ searchResult }: Props) {
  const [activeTab, setActiveTab] = useState<'BestPrice' | 'TollState'>('BestPrice');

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
          style={[styles.tab, activeTab === 'TollState' && styles.activeTab]}
          onPress={() => setActiveTab('TollState')}
        >
          <Text style={[styles.tabText, activeTab === 'TollState' && styles.activeTabText]}>
            Toll, State Tax
          </Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: scaleHeight(20) }} />

      <ScrollView style={{ flex: 1 }}>
        {activeTab === 'BestPrice' ? (
          <BestPrice options={searchResult.options} />
        ) : (
          <TollState />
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
    borderTopLeftRadius: 45,
    borderTopRightRadius: 45,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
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
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'black',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: customColors.main,
  },
  tabText: {
    color: 'grey',
    fontWeight: 'bold',
  },
  activeTabText: {
    color: 'black',
  },
});