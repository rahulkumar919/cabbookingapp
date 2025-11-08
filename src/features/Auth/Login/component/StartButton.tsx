import { EvilIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, ActivityIndicator } from 'react-native';

import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '../../../../shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import ThemedText from '@/components/themed/ThemedText';
import ThemedTouchable from '@/components/themed/TouchableOpacity';

interface StartButtonProps {
  text?: string;
  onPress: () => void; // 🔹 instead of navigateTo
  loading?: boolean;
}

export default function StartButton({
  text = "Let's Get Started",
  onPress,
  loading = false,
}: StartButtonProps) {
  return (
    <ThemedTouchable
      style={[styles.button, loading && { opacity: 0.6 }]}
      onPress={!loading ? onPress : undefined}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator color="#000" />
      ) : (
        <>
          <ThemedText style={styles.text}>{text}</ThemedText>
          <EvilIcons
            name="arrow-right"
            size={scaleFont(30)}
            color="#000000"
            style={styles.icon}
          />
        </>
      )}
    </ThemedTouchable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: customColors.main,
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(15),
    alignSelf: 'center',
    marginTop: scaleHeight(30),
  },
  text: {
    color: '#000000',
    fontSize: scaleFont(18),
    fontWeight: '400',
    marginRight: scaleWidth(8),
  },
  icon: {
    marginTop: scaleHeight(2),
  },
});
