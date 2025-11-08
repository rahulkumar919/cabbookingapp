import React, { useState } from 'react';
import { StyleSheet } from 'react-native';

import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '../../../../shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import ThemedInput from '@/components/themed/ThemedInput';
import ThemedText from '@/components/themed/ThemedText';
import ThemedView from '@/components/themed/ThemedView';
import ThemedTouchable from '@/components/themed/TouchableOpacity';

export default function SignupCaptchaInput() {
  const [numberInput, setNumberInput] = useState('');
  const [captchaCode, setCaptchaCode] = useState('A7B9');

  const refreshCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let newCode = '';
    for (let i = 0; i < 4; i++) {
      newCode += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(newCode);
    setNumberInput('');
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>Enter number shown in image below </ThemedText>

      <ThemedInput
        style={styles.input}
        placeholder="xxxx"
        value={numberInput}
        onChangeText={setNumberInput}
        keyboardType="numeric"
      />

      <ThemedView style={styles.captchaContainer}>
        <ThemedView style={styles.captchaBox}>
          <ThemedText style={styles.captchaText}>{captchaCode}</ThemedText>
        </ThemedView>

        <ThemedTouchable style={styles.refreshButton} onPress={refreshCaptcha}>
          <ThemedText style={styles.refreshText}>↻</ThemedText>
        </ThemedTouchable>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    // marginTop: scaleHeight(30),
    width: '100%',
    alignItems: 'flex-start', // stays at left
  },
  label: {
    fontSize: scaleFont(13),
    fontWeight: '700',
    color: '#1F1F1F',
    width: '100%',
    textAlign: 'left',
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#141313',
    fontSize: scaleFont(16),
    paddingVertical: scaleHeight(19),
    color: '#1F1F1F',
    width: '100%',
  },
  captchaContainer: {
    flexDirection: 'row',
    alignItems: 'center', // aligned horizontally
    justifyContent: 'flex-start', // stays at left
    marginTop: scaleHeight(20),
    width: '100%',
    gap: scaleWidth(12),
  },
  captchaBox: {
    backgroundColor: customColors.main,
    paddingHorizontal: scaleWidth(30),
    paddingVertical: scaleHeight(2),
    justifyContent: 'center',
    alignItems: 'center',
  },
  captchaText: {
    fontFamily: 'DM Sans',
    fontSize: scaleFont(32),
    fontWeight: '700',
    color: '#595858',
    letterSpacing: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    transform: [
      { rotate: '-3deg' },
      { skewX: '3deg' },
      { skewY: '1deg' },
    ],
    opacity: 0.85,
  },
  refreshButton: {
    padding: scaleWidth(8),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: scaleWidth(6),
  },
  refreshText: {
    fontSize: scaleFont(28),
    fontWeight: '700',
  },
});
