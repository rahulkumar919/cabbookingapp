// src/components/ToastUI.tsx
import React from 'react';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';
import { StyleSheet } from 'react-native';

const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={styles.success}
      contentContainerStyle={styles.content}
      text1Style={styles.text1}
      text2Style={styles.text2}
    />
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={styles.error}
      contentContainerStyle={styles.content}
      text1Style={styles.text1}
      text2Style={styles.text2}
    />
  ),
  info: (props: any) => (
    <BaseToast
      {...props}
      style={styles.info}
      contentContainerStyle={styles.content}
      text1Style={styles.text1}
      text2Style={styles.text2}
    />
  ),
  bigSuccess: (props: any) => (
    <BaseToast
      {...props}
      style={styles.bigSuccess}
      contentContainerStyle={styles.bigContent}
      text1Style={styles.bigText1}
      text2Style={styles.bigText2}
    />
  ),
  bigError: (props: any) => (
    <ErrorToast
      {...props}
      style={styles.bigError}
      contentContainerStyle={styles.bigContent}
      text1Style={styles.bigText1}
      text2Style={styles.bigText2}
    />
  ),
  bigInfo: (props: any) => (
    <BaseToast
      {...props}
      style={styles.bigInfo}
      contentContainerStyle={styles.bigContent}
      text1Style={styles.bigText1}
      text2Style={styles.bigText2}
    />
  ),
};

// src/components/ToastUI.tsx
export const ToastUI = () => (
  <Toast
    config={toastConfig}
    visibilityTime={6000} // 👈 show toast for 6 seconds
    autoHide={true}
  />
);


const styles = StyleSheet.create({
  success: { borderLeftColor: '#4CAF50' },
  error: { borderLeftColor: '#F44336' },
  info: { borderLeftColor: '#2196F3' },
  bigSuccess: { backgroundColor: '#4CAF50', height: 120 },
  bigError: { backgroundColor: '#F44336', height: 120 },
  bigInfo: { backgroundColor: '#2196F3', height: 120 },
  content: { paddingHorizontal: 15 },
  bigContent: { paddingHorizontal: 20, justifyContent: 'center' },
  text1: { fontSize: 15, fontWeight: '600' },
  text2: { fontSize: 13, opacity: 0.8 },
  bigText1: { fontSize: 18, fontWeight: 'bold' },
  bigText2: { fontSize: 15, opacity: 0.9 },
});