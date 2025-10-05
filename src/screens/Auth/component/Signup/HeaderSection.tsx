import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/layout/themed';
import { scaleFont, scaleHeight } from '@/constants/scaling.constant';

export default function HeaderSection() {
  return (
    <View style={styles.headerContainer}>
      <ThemedText style={styles.heading}>Build your profile</ThemedText>
      <ThemedText style={styles.subText}>It will take only 2 mins</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    height: scaleHeight(220),
    backgroundColor: '#fdb813',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: scaleFont(28),
    fontWeight: '700',
    color: '#333333',
  },
  subText: {
    fontSize: scaleFont(16),
    color: '#555555',
    marginTop: 8,
  },
});
