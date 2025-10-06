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
import {
  ThemedText,
  ThemedInput,
  ThemedTouchable,
  ThemedView,
} from '@/components/themed';
import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '@/theme/scaling.constant';
import countriesDetails from '@/utils/countries.utils';
import { Entypo, MaterialIcons } from '@expo/vector-icons';

export default function MobileNumberInput() {
  const [selectedCountry, setSelectedCountry] = useState(countriesDetails[1]);
  const [showCountryList, setShowCountryList] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <ThemedText style={styles.label}>Enter your mobile number</ThemedText>

        <ThemedView style={styles.inputRow}>
          <ThemedView style={styles.leftRow}>
            <MaterialIcons
              name="verified-user"
              size={scaleFont(22)}
              color="#000"
              style={styles.verifiedIcon}
            />
            <ThemedTouchable
              style={styles.countrySelector}
              onPress={() => setShowCountryList(true)}
            >
              <Image
                source={{ uri: selectedCountry.flag }}
                style={styles.flagImage}
              />
              <ThemedText style={styles.dialCode}>
                {selectedCountry.dialCode}
              </ThemedText>
              <Entypo
                name="chevron-small-down"
                size={scaleFont(20)}
                color="#000000"
              />
            </ThemedTouchable>
          </ThemedView>

          <ThemedInput
            style={styles.input}
            keyboardType="phone-pad"
            placeholder="XXXXXXXXXX"
            value={mobileNumber}
            onChangeText={setMobileNumber}
          />
        </ThemedView>

        {/* Modal */}
        <Modal
          visible={showCountryList}
          animationType="slide"
          transparent={true}
        >
          <TouchableWithoutFeedback onPress={() => setShowCountryList(false)}>
            <View style={styles.modalBackground}>
              <View style={styles.dropdownContainer}>
                <FlatList
                  data={countriesDetails}
                  keyExtractor={(item) => item.code}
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
                      <Image
                        source={{ uri: item.flag }}
                        style={styles.flagImage}
                      />
                      <ThemedText style={styles.countryName}>
                        {item.name}
                      </ThemedText>
                      <ThemedText style={styles.countryDial}>
                        {item.dialCode}
                      </ThemedText>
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
    alignSelf: 'stretch',
    alignItems: 'flex-start',
    width: '100%',
  },
  label: {
    fontSize: scaleFont(16),
    fontWeight: '600',
    color: '#1F1F1F',
    marginBottom: scaleHeight(10),
    width: '100%',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: scaleWidth(10),
  },
  verifiedIcon: {
    marginRight: scaleWidth(6),
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagImage: {
    width: scaleWidth(22),
    height: scaleHeight(16),
    borderRadius: 3,
  },
  dialCode: {
    fontSize: scaleFont(15),
    color: '#000',
    marginLeft: scaleWidth(6),
  },
  input: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    fontSize: scaleFont(15),
    paddingVertical: scaleHeight(6),
    color: '#1F1F1F',
    width: '100%',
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
    width: '100%',
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(14),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    width: '100%',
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

