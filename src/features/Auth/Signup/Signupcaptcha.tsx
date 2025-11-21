import React, { useState, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import ThemedInput from '@/components/themed/ThemedInput';
import ThemedText from '@/components/themed/ThemedText';
import ThemedView from '@/components/themed/ThemedView';
import ThemedTouchable from '@/components/themed/TouchableOpacity';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';

type Props = {
  onCaptchaMatch: (isValid: boolean) => void;
  refreshCaptchaExternal?: (fn: () => void) => void;
};

export default function SignupCaptchaInput({ onCaptchaMatch, refreshCaptchaExternal }: Props) {
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha());
  const [userInput, setUserInput] = useState('');

  function generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let newCode = '';
    for (let i = 0; i < 4; i++) {
      newCode += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return newCode;
  }

  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setUserInput('');
    onCaptchaMatch(false);
  };

  useEffect(() => {
    if (refreshCaptchaExternal) {
      refreshCaptchaExternal(refreshCaptcha);
    }
  }, []);

  useEffect(() => {
    onCaptchaMatch(userInput.toUpperCase() === captchaCode.toUpperCase());
  }, [userInput, captchaCode]);

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>Enter the code shown below</ThemedText>
      <ThemedInput
        style={styles.input}
        placeholder="XXXX"
        value={userInput}
        onChangeText={setUserInput}
        keyboardType="default" // ✅ allow letters + numbers
        autoCapitalize="characters"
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
    width: '100%',
    alignItems: 'flex-start',
  },
  label: {
    fontSize: scaleFont(13),
    fontWeight: '700',
    color: '#1F1F1F',
    marginBottom: scaleHeight(8),
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#141313',
    fontSize: scaleFont(16),
    paddingVertical: scaleHeight(14),
    width: '100%',
    color: '#1F1F1F',
  },
  captchaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: scaleHeight(20),
    gap: scaleWidth(12),
  },
  captchaBox: {
    backgroundColor: customColors.main,
    paddingHorizontal: scaleWidth(30),
    paddingVertical: scaleHeight(4),
    justifyContent: 'center',
    alignItems: 'center',
  },
  captchaText: {
    fontSize: scaleFont(32),
    fontWeight: '700',
    color: '#595858',
    letterSpacing: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    transform: [{ rotate: '-3deg' }, { skewX: '3deg' }, { skewY: '1deg' }],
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
