// src/components/CarCard.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Image,
} from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import { useNavigation } from '@react-navigation/native';

interface Car {
  id?: number;
  discount?: string;
  type?: string;
  name?: string;
  priceCurrent?: string;
  model: string;
  priceOld?: string;
  image?: string;
}

interface CarCardProps {
  car: Car;
  pickupTime?: string;
  returnTime?: string;
  fromCity?: string;
  toCity?: string;
  onConfirm?: () => void;
  navigationTargetConfirm?: string;
  navigationTargetModify?: string;
}

export default function CarCard({
  car,
  pickupTime,
  returnTime,
  fromCity,
  toCity,
  onConfirm,
  navigationTargetConfirm,
  navigationTargetModify,
}: CarCardProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation<any>();

  const handleConfirm = () => {
    setModalVisible(false);
    if (navigationTargetConfirm) {
      navigation.navigate(navigationTargetConfirm, {
        car,
        pickupTime,
        returnTime,
        fromCity,
        toCity,
      });
    }
    onConfirm && onConfirm();
  };

  const handleModify = () => {
    setModalVisible(false);
    if (navigationTargetModify) {
      navigation.navigate(navigationTargetModify, { car });
    }
  };

  return (
    <>
      {/* Card */}
      <TouchableOpacity style={styles.container} onPress={() => setModalVisible(true)}>
        <View style={styles.card}>
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>
              {car.discount || '10% Discount'}
            </Text>
          </View>
          <View style={styles.iconContainer}>
            {car.image ? (
              <Image
                source={{ uri: car.image }}
                style={{ width: 60, height: 60, resizeMode: 'contain' }}
              />
            ) : (
              <Text style={{ color: '#000000', fontSize: 40 }}>🚗</Text>
            )}
          </View>
        </View>

        <View style={styles.card2}>
          <Text style={styles.carType}>
            {car.type || 'HATCHBACK (AC) (4+1 seater)'}
          </Text>
          <Text style={styles.carName}>{car.model || 'Swift / WagonR'}</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.priceCurrent}>{car.priceCurrent || '$57,749.51'}</Text>
            <Text style={styles.priceOld}>{car.priceOld || '$64,166'}</Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* Popup Modal */}
      <Modal transparent visible={modalVisible} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Confirm Trip Details</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.modalText}>Pickup: {pickupTime}</Text>
            <Text style={styles.arrow}>↓</Text>
            <Text style={styles.modalText}>Return: {returnTime}</Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modifyButton} onPress={handleModify}>
                <Text style={styles.modifyText}>Modify</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
                <Text style={styles.confirmText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: scaleHeight(0.4),
    marginBottom: scaleHeight(20),
  },
  card: {
    backgroundColor: customColors.white,
    borderRadius: scaleWidth(12),
    borderWidth: scaleWidth(1),
    borderColor: customColors.main,
    marginBottom: scaleHeight(16),
  },
  card2: {
    flex: 1,
    alignSelf: 'flex-start',
    borderRadius: scaleWidth(12),
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(12),
    marginBottom: scaleHeight(16),
  },
  discountBadge: {
    backgroundColor: customColors.main,
    alignSelf: 'flex-start',
    paddingHorizontal: scaleWidth(11),
    paddingVertical: scaleHeight(6),
    borderTopLeftRadius: scaleWidth(12),
    borderTopRightRadius: scaleWidth(12),
  },
  discountText: { fontSize: scaleFont(12), fontWeight: 'bold', color: 'black' },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scaleHeight(8),
  },
  carType: {
    fontSize: scaleFont(16),
    color: '#000000',
  },
  carName: {
    fontSize: scaleFont(18),
    color: 'gray',
    marginBottom: scaleHeight(8),
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(10),
  },
  priceCurrent: { color: 'black', fontWeight: 'bold', fontSize: scaleFont(20) },
  priceOld: {
    color: customColors.main,
    textDecorationLine: 'line-through',
    fontSize: scaleFont(20),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(20),
  },
  modalContent: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: scaleWidth(20),
    padding: scaleWidth(20),
    alignItems: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalTitle: { fontSize: scaleFont(16), fontWeight: 'bold' },
  closeButton: { fontSize: scaleFont(20), fontWeight: 'bold' },
  modalText: {
    fontSize: scaleFont(16),
    marginVertical: scaleHeight(6),
    textAlign: 'center',
  },
  arrow: {
    fontSize: scaleFont(20),
    textAlign: 'center',
    marginVertical: scaleHeight(6),
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: scaleHeight(20),
    gap: scaleWidth(12),
  },
  modifyButton: {
    flex: 1,
    backgroundColor: 'black',
    paddingVertical: scaleHeight(12),
    borderRadius: scaleWidth(30),
    alignItems: 'center',
  },
  modifyText: { color: 'white', fontWeight: 'bold' },
  confirmButton: {
    flex: 1,
    backgroundColor: customColors.main,
    paddingVertical: scaleHeight(12),
    borderRadius: scaleWidth(30),
    alignItems: 'center',
  },
  confirmText: { color: 'black', fontWeight: 'bold' },
});

