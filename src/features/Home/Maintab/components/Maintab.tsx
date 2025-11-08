import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MainTabs({
  activeTab,
  setActiveTab,
}: {
  activeTab: 'Outstation' | 'Local/Airport';
  setActiveTab: (tab: 'Outstation' | 'Local/Airport') => void;
}) {
  return (
    <View style={styles.tabContainer}>
      <TouchableOpacity
        style={[
          styles.tab,
          activeTab === 'Outstation' ? styles.activeTab : styles.inactiveTab,
        ]}
        onPress={() => setActiveTab('Outstation')}
      >
        <Text
          style={[
            styles.tabText,
            activeTab === 'Outstation' ? styles.activeText : styles.inactiveText,
          ]}
        >
          Outstation
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.tab,
          activeTab === 'Local/Airport' ? styles.activeTab : styles.inactiveTab,
        ]}
        onPress={() => setActiveTab('Local/Airport')}
      >
        <Text
          style={[
            styles.tabText,
            activeTab === 'Local/Airport' ? styles.activeText : styles.inactiveText,
          ]}
        >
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
    marginVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(16), // padding inside, not margin
  },
  tab: {
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(32),
    borderRadius: scaleWidth(30),
    borderWidth: 1, // black border width
    borderColor: '#000', // black border color
    marginHorizontal: scaleWidth(1),
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: customColors.main,
  },
  inactiveTab: {
    backgroundColor: '#fff',
  },
  tabText: {
    fontSize: scaleFont(18),
    // fontWeight: '500',
  },
  activeText: {
    color: '#000',
    // fontWeight: '600',
  },
  inactiveText: {
    color: '#000',
    // fontWeight: '500',
  },
});
