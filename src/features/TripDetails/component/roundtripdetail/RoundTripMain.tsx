// src/component/roundtripdetail/RoundTripMain.tsx
import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import BestPrice from './BestPrice';
import TollState from './TollState';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import { SearchCabsResponse, searchCabs, SearchCabsPayload } from '@/services/booking/searchCabs';

type Props = {
  searchResult: SearchCabsResponse;
  fromCity?: string;
  toCity?: string;
  pickupDate?: string;
  returnDate?: string;
  viaCities?: string[];
  includeTolls?: boolean;
  onUpdateSearch?: (result: SearchCabsResponse) => void;
};

export default function RoundTripMain({
  searchResult: initialResult,
  fromCity,
  toCity,
  pickupDate,
  returnDate,
  viaCities = [],
  includeTolls: initialIncludeTolls = true,
  onUpdateSearch,
}: Props) {
  const [activeTab, setActiveTab] = useState<'BestPrice' | 'TollState'>('BestPrice');
  const [searchResult, setSearchResult] = useState<SearchCabsResponse>(initialResult);
  const [includeTolls, setIncludeTolls] = useState(initialIncludeTolls);

  // Guard: required fields must be present
  if (!fromCity || !toCity || !pickupDate || !returnDate) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center', marginTop: 20 }}>
          Missing trip details. Please go back and search again.
        </Text>
      </View>
    );
  }

  const refetchWithTolls = useCallback(
    async (tolls: boolean) => {
      const payload: SearchCabsPayload = {
        from: fromCity,
        to: toCity,
        type: 'ROUND_TRIP',
        startDateTime: pickupDate,
        endDateTime: returnDate,
        viaCities,
        includeTolls: tolls,
      };

      try {
        const result = await searchCabs(payload);
        setSearchResult(result);
        setIncludeTolls(tolls);
        onUpdateSearch?.(result);
      } catch (err: any) {
        Alert.alert('Error', err.message || 'Failed to update prices');
      }
    },
    [fromCity, toCity, pickupDate, returnDate, viaCities, onUpdateSearch]
  );

  const handleTabChange = (tab: 'BestPrice' | 'TollState') => {
    const shouldIncludeTolls = tab === 'TollState';
    if (includeTolls !== shouldIncludeTolls) {
      refetchWithTolls(shouldIncludeTolls);
    }
    setActiveTab(tab);
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'BestPrice' && styles.activeTab]}
          onPress={() => handleTabChange('BestPrice')}
        >
          <Text style={[styles.tabText, activeTab === 'BestPrice' && styles.activeTabText]}>
            Best Price
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'TollState' && styles.activeTab]}
          onPress={() => handleTabChange('TollState')}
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
          <TollState options={searchResult.options} />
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
  tabContainer: { marginTop: scaleHeight(10), flexDirection: 'row', justifyContent: 'space-between' },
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
  tabText: { color: 'grey', fontWeight: 'bold', fontSize: scaleFont(14) },
  activeTabText: { color: 'black', fontSize: scaleFont(14) },
});