import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function OutstationTabs({
  activeSubTab,
  setActiveSubTab,
}: {
  activeSubTab: 'RoundTrip' | 'OneWay';
  setActiveSubTab: (tab: 'RoundTrip' | 'OneWay') => void;
}) {
  return (
    <View style={styles.subTabContainer}>
      <TouchableOpacity
        style={[
          styles.subTab,
          activeSubTab === 'RoundTrip' && styles.activeSubTab,
        ]}
        onPress={() => setActiveSubTab('RoundTrip')}
      >
        <Text
          style={[
            styles.subText,
            activeSubTab === 'RoundTrip' ? styles.activeText : styles.inactiveText,
          ]}
        >
          Round Trip
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.subTab,
          activeSubTab === 'OneWay' && styles.activeSubTab,
        ]}
        onPress={() => setActiveSubTab('OneWay')}
      >
        <Text
          style={[
            styles.subText,
            activeSubTab === 'OneWay' ? styles.activeText : styles.inactiveText,
          ]}
        >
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
    backgroundColor: '#e0e0e0', // grey background covering whole tabs
    borderRadius: scaleWidth(30),
    padding: scaleWidth(4),
  },
  subTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: scaleHeight(12),
    borderRadius: scaleWidth(30),
  },
  activeSubTab: {
    backgroundColor: '#000',
  },
  subText: {
    fontSize: scaleFont(16),
    fontWeight: '500',
  },
  activeText: {
    color: customColors.white,
    fontWeight: '600',
  },
  inactiveText: {
    color: '#000',
  },
});
