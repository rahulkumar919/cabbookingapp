import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { ThemedText, ThemedInput, ThemedTouchable, ThemedView } from '@/components/layout/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/constants/scaling.constant';

export default function CaptchaInput() {
  const [numberInput, setNumberInput] = useState('');
  const [captchaCode, setCaptchaCode] = useState('A7B9'); // Initial captcha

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
      {/* Top label */}
      <ThemedText style={styles.label}>Enter number shown in image</ThemedText>

      {/* Underlined input */}
      <ThemedInput
        style={styles.input}
        placeholder="Enter number here"
        value={numberInput}
        onChangeText={setNumberInput}
        keyboardType="numeric"
      />

      {/* Captcha Box + Refresh */}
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
    gap: scaleHeight(12),
    paddingHorizontal: scaleWidth(20),
  },
  label: {
    fontSize: scaleFont(16),
    fontWeight: '600',
    color: '#1F1F1F',
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    fontSize: scaleFont(16),
    paddingVertical: scaleHeight(6),
    color: '#1F1F1F',
  },
  captchaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: scaleHeight(10),
    gap: scaleWidth(10),
  },
  captchaBox: {
    backgroundColor: '#FFD700', // yellow
    borderRadius: scaleWidth(8),
    paddingHorizontal: scaleWidth(40),
    paddingVertical: scaleHeight(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  captchaText: {
    fontSize: scaleFont(18),
    fontWeight: '700',
    color: '#000',
  },
  refreshButton: {
    padding: scaleWidth(8),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eee',
    borderRadius: scaleWidth(6),
  },
  refreshText: {
    fontSize: scaleFont(18),
    fontWeight: '700',
  },
});
