// src/components/GetPrices.tsx
import React from 'react';
import { StyleSheet, ActivityIndicator } from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import { EvilIcons } from '@expo/vector-icons';
import customColors from '@/shared/theme/style.constant';
import ThemedTouchable from '@/components/themed/TouchableOpacity';
import ThemedText from '@/components/themed/ThemedText';

interface GetPricesProps {
  text?: string;
  onPress: () => void;
  loading?: boolean;
}

export default function GetPrices({ text = 'Get Prices', onPress, loading = false }: GetPricesProps) {
  return (
    <ThemedTouchable
      style={[styles.button, loading && { opacity: 0.7 }]}
      onPress={!loading ? onPress : undefined}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#000" />
      ) : (
        <>
          <ThemedText style={styles.text}>{text}</ThemedText>
          <EvilIcons name="arrow-right" size={scaleFont(30)} color="#000" style={styles.icon} />
        </>
      )}
    </ThemedTouchable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: customColors.main,
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(8),
    paddingHorizontal: scaleWidth(20),
    marginTop: scaleHeight(10),
    alignSelf: 'center',
  },
  text: {
    color: '#000',
    fontSize: scaleFont(18),
    fontWeight: '400',
    marginRight: scaleWidth(8),
  },
  icon: {
    marginTop: scaleHeight(0),
  },
});
