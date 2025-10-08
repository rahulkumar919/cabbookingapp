import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
  Modal,
} from 'react-native';
import { ThemedText, ThemedView } from '@/components/themed';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { scaleFont, scaleHeight, scaleWidth } from '@/theme/scaling.constant';

interface City {
  id: string;
  name: string;
  state: string;
  pincode: string;
}

interface CitySelectorProps {
  label: string; // e.g. "From", "To", "Via"
  cities: City[];
  selectedCity?: string;
  onSelect: (city: string) => void;
  dotColor?: string;
  placeholder?: string;
}

export const SingleInputSelector: React.FC<CitySelectorProps> = ({
  label,
  cities,
  selectedCity = '',
  onSelect,
  dotColor = '#060000',
  placeholder = 'Select City',
}) => {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');

  const handleSelect = (cityName: string) => {
    onSelect(cityName);
    setShowModal(false);
    setSearch('');
  };

  const filteredCities = cities.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.inputRow}>
      {/* Dot and dotted line */}
      <View style={styles.dotContainer}>
        <View style={[styles.dot, { backgroundColor: dotColor }]} />
        <View style={styles.dottedLineBelow} />
      </View>

      {/* Text and Input */}
      <View style={styles.textContainer}>
        <ThemedText style={styles.label}>{label}:</ThemedText>
        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => setShowModal(true)}
          activeOpacity={0.8}
        >
          <ThemedText style={styles.inputText}>
            {selectedCity || placeholder}
          </ThemedText>

          {selectedCity ? (
            <TouchableOpacity
              onPress={() => onSelect('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <MaterialCommunityIcons
                name="close-circle-outline"
                size={26}
                color="#333"
              />
            </TouchableOpacity>
          ) : (
            <MaterialCommunityIcons
              name="chevron-down"
              size={26}
              color="#555"
            />
          )}
        </TouchableOpacity>
      </View>

      {/* City Picker Modal */}
      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Search Bar */}
            <View style={styles.searchRow}>
              <TextInput
                placeholder="Search city..."
                value={search}
                onChangeText={setSearch}
                style={styles.searchInput}
                placeholderTextColor="#888"
              />
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <ThemedText style={styles.cancelText}>Cancel</ThemedText>
              </TouchableOpacity>
            </View>

            {/* City List */}
            <FlatList
              data={filteredCities}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.cityItem}
                  onPress={() => handleSelect(item.name)}
                >
                  <ThemedText style={styles.cityName}>{item.name}</ThemedText>
                  <ThemedText style={styles.cityDetails}>
                    {item.state} • {item.pincode}
                  </ThemedText>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: scaleHeight(16),
  },
  dotContainer: {
    alignItems: 'center',
    marginRight: scaleWidth(12),
  },
  dot: {
    width: scaleWidth(16),
    height: scaleWidth(16),
    borderRadius: scaleWidth(8),
  },
  dottedLineBelow: {
    // width: 1,
    // height: scaleHeight(50),
    // // borderStyle: 'dashed',
    // borderWidth: 1,
    // borderColor: '#aaa',
    // marginTop: scaleHeight(4),
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: scaleFont(17),
    fontWeight: '500',
    marginBottom: scaleHeight(6),
  },
  inputBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#999',
    paddingVertical: scaleHeight(8),
  },
  inputText: {
    fontSize: scaleFont(18),
    fontWeight: '700',
    color: '#333',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: scaleWidth(16),
    height: '60%',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(8),
    fontSize: scaleFont(15),
  },
  cancelText: {
    fontSize: scaleFont(15),
    fontWeight: '500',
    marginLeft: scaleWidth(12),
    color: 'red',
  },
  cityItem: {
    paddingVertical: scaleHeight(12),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cityName: {
    fontSize: scaleFont(16),
    fontWeight: '600',
  },
  cityDetails: {
    fontSize: scaleFont(14),
    color: '#555',
  },
});
