import React, { useState } from 'react';
import {
  StyleSheet,
  Image,
  FlatList,
  Modal,
  View,
  TouchableWithoutFeedback,
  Keyboard,
  Pressable,
} from 'react-native';
import { ThemedText, ThemedInput, ThemedTouchable, ThemedView } from '@/components/layout/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/constants/scaling.constant';
import countriesDetails from '@/components/utils/countries.utils';
import { AntDesign, Entypo, MaterialIcons } from '@expo/vector-icons';

export default function MobileNumberInput() {
  const [selectedCountry, setSelectedCountry] = useState(countriesDetails[0]);
  const [showCountryList, setShowCountryList] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <ThemedText style={styles.label}>Enter your mobile number</ThemedText>

        {/* Row: Verified icon + Country + Mobile */}
        <ThemedView style={styles.inputRow}>
          {/* Verified Icon + Country */}
          <ThemedView style={styles.leftRow}>
            <MaterialIcons
              name="verified-user"
              size={scaleFont(24)}
              color="#000"
              style={styles.verifiedIcon}
            />
            <ThemedTouchable
              style={styles.countrySelector}
              onPress={() => setShowCountryList(true)}
            >
              <Image source={{ uri: selectedCountry.flag }} style={styles.flagImage} />
              <ThemedText style={styles.dialCode}>{selectedCountry.dialCode}</ThemedText>
              <Entypo name="chevron-small-down" size={scaleFont(24)} color="#000000" />
            </ThemedTouchable>
          </ThemedView>

          {/* Mobile Number Input */}
          <ThemedInput
            style={styles.input}
            keyboardType="phone-pad"
            placeholder="Enter mobile number"
            value={mobileNumber}
            onChangeText={setMobileNumber}
          />
        </ThemedView>

        {/* Modal for Country List */}
        <Modal visible={showCountryList} animationType="slide" transparent={true}>
          <TouchableWithoutFeedback onPress={() => setShowCountryList(false)}>
            <View style={styles.modalBackground}>
              <View style={styles.dropdownContainer}>
                <FlatList
                  data={countriesDetails}
                  keyExtractor={(item) => item.code}
                  showsVerticalScrollIndicator={true}
                  renderItem={({ item }) => (
                    <Pressable
                      style={({ pressed }) => [
                        styles.dropdownItem,
                        pressed && styles.dropdownItemPressed,
                      ]}
                      onPress={() => {
                        setSelectedCountry(item);
                        setShowCountryList(false);
                      }}
                    >
                      <Image source={{ uri: item.flag }} style={styles.flagImage} />
                      <ThemedText style={styles.countryName}>{item.name}</ThemedText>
                      <ThemedText style={styles.countryDial}>{item.dialCode}</ThemedText>
                    </Pressable>
                  )}
                />
              </View>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </ThemedView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scaleWidth(20),
    marginTop: scaleHeight(30),
  },
  label: {
    fontSize: scaleFont(16),
    fontWeight: '600',
    color: '#1F1F1F',
    marginBottom: scaleHeight(12),
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: scaleWidth(12), // gap between leftRow and mobile input
  },
  verifiedIcon: {
    marginRight: scaleWidth(6), // gap between verified icon and country selector
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: scaleWidth(6),
  },
  flagImage: {
    width: scaleWidth(24),
    height: scaleHeight(18),
    borderRadius: 3,
  },
  dialCode: {
    fontSize: scaleFont(16),
    color: '#000',
    marginLeft: scaleWidth(6),
  },
  input: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    fontSize: scaleFont(16),
    paddingVertical: scaleHeight(6),
    color: '#1F1F1F',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    paddingHorizontal: scaleWidth(20),
  },
  dropdownContainer: {
    maxHeight: scaleHeight(400),
    backgroundColor: '#fff',
    borderRadius: scaleWidth(8),
    paddingVertical: scaleHeight(8),
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(14),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dropdownItemPressed: {
    backgroundColor: '#e0f0ff',
  },
  countryName: {
    flex: 1,
    fontSize: scaleFont(15),
    color: '#1F1F1F',
    marginLeft: scaleWidth(8),
  },
  countryDial: {
    fontSize: scaleFont(14),
    color: '#777',
  },
});
