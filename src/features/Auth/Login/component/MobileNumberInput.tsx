
import ThemedInput from '@/components/themed/ThemedInput';
import ThemedText from '@/components/themed/ThemedText';
import ThemedView from '@/components/themed/ThemedView';
import ThemedTouchable from '@/components/themed/TouchableOpacity';
import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '@/shared/theme/scaling.constant';
import countriesDetails from '@/shared/utils/countries.utils';
import { Entypo, MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  Keyboard,
  Modal,
  Pressable,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

interface MobileNumberInputProps {
  mobileNumber: string;
  setMobileNumber: (value: string) => void;
}

export default function MobileNumberInput({ mobileNumber, setMobileNumber }: MobileNumberInputProps) {
  const [selectedCountry, setSelectedCountry] = useState(countriesDetails[1]);
  const [showCountryList, setShowCountryList] = useState(false);



  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <ThemedText style={styles.label}>Enter your mobile number</ThemedText>

        <ThemedView style={styles.inputRow}>
          {/* Left Section: Verified icon + Country Selector */}
          <ThemedView style={styles.leftRow}>
            <ThemedTouchable onPress={() => setShowCountryList(true)}>
              <MaterialIcons
                name="verified-user"
                size={scaleFont(22)}
                color="#000"
                style={styles.verifiedIcon}
              />
            </ThemedTouchable>

            <ThemedTouchable
              style={styles.countrySelectorWrapper}
              onPress={() => setShowCountryList(true)}
            >
              <ThemedView style={styles.countryColumn}>
                {/* Row: Flag + Dial Code */}
                <ThemedView style={styles.flagDialRow}>
                  <Image
                    source={{ uri: selectedCountry.flag }}
                    style={styles.flagImage}
                  />
                  <ThemedText style={styles.dialCode}>
                    {selectedCountry.dialCode}
                  </ThemedText>
                </ThemedView>

                {/* Country name below */}
                <ThemedText style={styles.countryNameBelow}>
                  {selectedCountry.name}
                </ThemedText>
              </ThemedView>
            </ThemedTouchable>
          </ThemedView>

          {/* Right Section: Phone input */}
          <ThemedView style={styles.number}>
            <ThemedTouchable onPress={() => setShowCountryList(true)}>
              <Entypo
                name="chevron-small-down"
                size={scaleFont(20)}
                color="#000000"
              />
            </ThemedTouchable>

 <ThemedView style={styles.inputWrapper}>
  <ThemedInput
    style={styles.input}
    keyboardType="phone-pad"
    placeholder="XXXXXXXXXX"
    value={mobileNumber}
onChangeText={(text) => {
  const cleanText = text.replace(selectedCountry.dialCode, '');
setMobileNumber( cleanText);

}}

  />
</ThemedView>

          </ThemedView>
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
    marginBottom: scaleHeight(40),
    width: '100%',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginRight: scaleWidth(10),
  },
  number: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1, // input fills remaining space
  },
  verifiedIcon: {
    marginRight: scaleWidth(6),
  },
  countrySelectorWrapper: {
    marginLeft: scaleWidth(6),
  },
  countryColumn: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  flagDialRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagImage: {
    width: scaleWidth(22),
    height: scaleHeight(16),
    borderRadius: scaleWidth(3),
  },
  dialCode: {
    fontSize: scaleFont(15),
    color: '#000',
    marginLeft: scaleWidth(6),
  },
  countryNameBelow: {
    fontSize: scaleFont(13),
    color: '#333',
    marginTop: scaleHeight(4),
    textAlign: 'center',
  },
  inputWrapper: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingVertical: scaleHeight(6),
    marginLeft: scaleWidth(8),
  },
  input: {
    fontSize: scaleFont(15),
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
