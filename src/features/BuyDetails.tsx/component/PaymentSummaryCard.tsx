import React from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import CustomButton from '@/components/Button';
import customColors from '@/shared/theme/style.constant';

interface PaymentSummaryProps {
  amount: number;
  onAddressChange?: (value: string) => void;
  onPaymentSelect?: (method: 'UPI' | 'RAZORPAY') => void; // 🟢 Add callback prop
}

export default function PaymentSummaryCard({
  amount,
  onAddressChange,
  onPaymentSelect,
}: PaymentSummaryProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Pay ₹{amount.toLocaleString()} advance and book
      </Text>
      <Text style={styles.subText}>Enter Complete Pickup address</Text>

      <TextInput
        placeholder=""
        placeholderTextColor="#777"
        style={styles.input}
        onChangeText={onAddressChange}
      />

      {/* 🟢 Trigger parent’s payment logic directly */}
      <CustomButton
        title="Pay via UPI"
        onPress={() => onPaymentSelect?.('UPI')} // 👈 treat as UPI / CASH
      />
      <CustomButton
        title="Pay via Other Modes"
        onPress={() => onPaymentSelect?.('RAZORPAY')} // 👈 open Razorpay
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000',
    paddingVertical: scaleHeight(20),
    paddingHorizontal: scaleWidth(16),
  },
  heading: {
    color: '#fff',
    fontWeight: '400',
    fontSize: scaleFont(21),
    textAlign: 'center',
  },
  subText: {
    color: customColors.main,
    fontSize: scaleFont(13),
    textAlign: 'left',
    marginTop: scaleHeight(8),
  },
  input: {
    backgroundColor: '#fff',
    marginTop: scaleHeight(10),
    paddingHorizontal: scaleWidth(12),
    paddingVertical: scaleHeight(8),
    fontSize: scaleFont(14),
    color: '#000',
  },
});
