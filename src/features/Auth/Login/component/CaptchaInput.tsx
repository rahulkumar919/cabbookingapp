
import ThemedInput from '@/components/themed/ThemedInput';
import ThemedText from '@/components/themed/ThemedText';
import ThemedView from '@/components/themed/ThemedView';
import ThemedTouchable from '@/components/themed/TouchableOpacity';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import React from 'react';
import { StyleSheet } from 'react-native';

interface CaptchaInputProps {
  captchaCode: string;
  onChangeCode: (code: string) => void;
  onRefresh: () => void;
  userInput: string;
  setUserInput: (value: string) => void;
}

export default function CaptchaInput({
  captchaCode,
  onRefresh,
  userInput,
  setUserInput,
}: CaptchaInputProps) {
  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>Enter number shown in image</ThemedText>

      <ThemedInput
        style={styles.input}
        placeholder=""
        value={userInput}
        onChangeText={setUserInput}
        keyboardType="default"
      />

      <ThemedView style={styles.captchaContainer}>
        <ThemedView style={styles.captchaBox}>
          <ThemedText style={styles.captchaText}>{captchaCode}</ThemedText>
        </ThemedView>
        <ThemedTouchable style={styles.refreshButton} onPress={onRefresh}>
          <ThemedText style={styles.refreshText}>↻</ThemedText>
        </ThemedTouchable>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: scaleHeight(40),
    width: '100%',
    alignItems: 'center',
  },
  label: {
    fontSize: scaleFont(16),
    fontWeight: '600',
    color: '#1F1F1F',
    width: '100%',
    textAlign: 'left',
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    fontSize: scaleFont(16),
    paddingVertical: scaleHeight(6),
    color: '#1F1F1F',
    width: '100%',
  },
  captchaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: scaleHeight(30),
    width: '100%',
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
    fontSize: scaleFont(30),
    fontWeight: '700',
  },
});
