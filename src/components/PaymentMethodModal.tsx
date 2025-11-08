import { scaleWidth, scaleFont, scaleHeight } from '@/shared/theme/scaling.constant';
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import Modal from 'react-native-modal';

interface PaymentMethodModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectPayment: (method: 'CASH' | 'RAZORPAY') => void;
  loading?: boolean;
  optionName?: string;
  finalAmount?: number;
}

const PaymentMethodModal: React.FC<PaymentMethodModalProps> = ({
  visible,
  onClose,
  onSelectPayment,
  loading = false,
  optionName,
  finalAmount,
}) => {
  return (
    <Modal
      isVisible={visible}
      onBackdropPress={onClose}
      style={styles.modal}
      backdropTransitionOutTiming={0}
    >
      <View style={styles.modalContent}>
        <Text style={styles.modalTitle}>Choose Payment Method</Text>
        <Text style={styles.modalText}>
          {optionName ? `${optionName}\n` : ''}
          {finalAmount ? `Total: ₹${finalAmount}` : ''}
        </Text>

        <View style={styles.modalButtons}>
          <TouchableOpacity
            style={[styles.modalBtn, styles.cashBtn]}
            onPress={() => onSelectPayment('CASH')}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#000" />
            ) : (
              <Text style={styles.cashText}>Pay Later (Cash)</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.modalBtn, styles.onlineBtn]}
            onPress={() => onSelectPayment('RAZORPAY')}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.onlineText}>Pay Online</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default PaymentMethodModal;

const styles = StyleSheet.create({
  modal: { justifyContent: 'center', margin: 0 },
  modalContent: {
    backgroundColor: '#fff',
    marginHorizontal: scaleWidth(30),
    borderRadius: scaleWidth(16),
    padding: scaleWidth(24),
    alignItems: 'center',
  },
  modalTitle: { 
    fontSize: scaleFont(20), 
    fontWeight: 'bold', 
    marginBottom: scaleHeight(12) 
  },
  modalText: {
    fontSize: scaleFont(15),
    textAlign: 'center',
    marginBottom: scaleHeight(20),
    color: '#444',
  },
  modalButtons: { 
    flexDirection: 'row', 
    gap: scaleWidth(12), 
    width: '100%' 
  },
  modalBtn: {
    flex: 1,
    paddingVertical: scaleHeight(14),
    borderRadius: scaleWidth(12),
    alignItems: 'center',
  },
  cashBtn: { backgroundColor: '#f1f1f1' },
  onlineBtn: { backgroundColor: '#1976d2' },
  cashText: { 
    color: '#000', 
    fontWeight: '600' 
  },
  onlineText: { 
    color: '#fff', 
    fontWeight: '600', 
    fontSize: scaleFont(16) 
  },
});
