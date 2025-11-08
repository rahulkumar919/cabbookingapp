// src/utils/SIngleInputSelector.tsx
import React, { useState } from 'react';
import {
  Modal,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  FlatList,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import { useCitySearch } from '@/services/fetchcities';
import ThemedText from '@/components/themed/ThemedText';

interface City {
  id: string;
  name: string;
  state: string;
  pincode: string;
}

interface CitySelectorProps {
  label: string;
  cities?: City[];                    // optional – not used when live search
  selectedCity?: string;
  onSelect: (data: {
    city: string;
    coordinates?: { lat: number; lng: number };
  }) => void;
  dotColor?: string;
  placeholder?: string;
}

export const SingleInputSelector: React.FC<CitySelectorProps> = ({
  label,
  selectedCity = '',
  onSelect,
  dotColor = '#060000',
  placeholder = 'Select City',
}) => {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const { suggestions, fetchCities } = useCitySearch();

  const handleSearchChange = (text: string) => {
    setSearch(text);
    fetchCities(text);
  };

  const handleSelect = (place: any) => {
    const cityName = place.display_name.split(',')[0].trim();
    const coordinates = {
      lat: parseFloat(place.lat),
      lng: parseFloat(place.lng),
    };

    onSelect({ city: cityName, coordinates });
    setShowModal(false);
    setSearch('');
  };

  const handleClear = () => {
    onSelect({ city: '' });
  };

  return (
    <View style={styles.inputRow}>
      {/* Dot and dotted line */}
      <View style={styles.dotContainer}>
        <View style={[styles.dot, { backgroundColor: dotColor }]} />
        <View style={styles.dottedLineBelow} />
      </View>

      {/* Label + Input */}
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
            <TouchableOpacity onPress={handleClear} hitSlop={8}>
              <MaterialCommunityIcons
                name="close-circle-outline"
                size={26}
                color="#333"
              />
            </TouchableOpacity>
          ) : (
            <MaterialCommunityIcons name="chevron-down" size={26} color="#555" />
          )}
        </TouchableOpacity>
      </View>

      {/* Live Search Modal */}
      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Search Bar */}
            <View style={styles.searchRow}>
              <TextInput
                placeholder="Search city..."
                value={search}
                onChangeText={handleSearchChange}
                style={styles.searchInput}
                placeholderTextColor="#888"
                autoFocus
              />
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <ThemedText style={styles.cancelText}>Cancel</ThemedText>
              </TouchableOpacity>
            </View>

            {/* Results */}
            <FlatList
              data={suggestions}
              keyExtractor={(item) => item.place_id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.cityItem}
                  onPress={() => handleSelect(item)}
                >
                  <ThemedText style={styles.cityName}>
                    {item.display_name.split(',')[0]}
                  </ThemedText>
                  <ThemedText style={styles.cityDetails}>
                    {item.display_name}
                  </ThemedText>
                </TouchableOpacity>
              )}
              keyboardShouldPersistTaps="handled"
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
    height: scaleHeight(16),
    borderRadius: scaleWidth(8),
  },
  dottedLineBelow: {
    width: 1,
    height: scaleHeight(50),
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#aaa',
    marginTop: scaleHeight(4),
  },
  textContainer: { flex: 1 },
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
    borderTopLeftRadius: scaleWidth(16),
    borderTopRightRadius: scaleWidth(16),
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
    borderRadius: scaleWidth(8),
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
  cityName: { fontSize: scaleFont(16), fontWeight: '600' },
  cityDetails: { fontSize: scaleFont(14), color: '#555' },
});