import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
} from 'react-native';
import { ThemedText, ThemedView } from '@/components/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/theme/scaling.constant';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface City {
  id: string;
  name: string;
  state: string;
  pincode: string;
}

interface CitySelectorProps {
  label: string;                     // e.g. "From", "To", "Via"
  cities: City[];                    // Array of city data
  selectedCity?: string;             // Currently selected city
  onSelect: (city: string) => void;  // Callback when city selected
  dotColor?: string;                 // Optional — change dot color per section
  placeholder?: string;              // Optional placeholder text
}

export const SingleInputSelector: React.FC<CitySelectorProps> = ({
  label,
  cities,
  selectedCity = '',
  onSelect,
  dotColor = '#000',
  placeholder = 'Select City',
}) => {
  const [showList, setShowList] = useState(false);
  const [search, setSearch] = useState('');

  const handleSelect = (cityName: string) => {
    onSelect(cityName);
    setShowList(false);
    setSearch('');
  };

  const filteredCities = cities.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ThemedView style={styles.container}>
      {/* Label Row */}
      <View style={styles.labelRow}>
        <View style={[styles.dot, { backgroundColor: dotColor }]} />
        <ThemedText style={styles.label}>{label}:</ThemedText>
      </View>

      {/* Input */}
      <TouchableOpacity
        style={styles.inputBox}
        onPress={() => setShowList((prev) => !prev)}
        activeOpacity={0.8}
      >
        <ThemedText style={styles.inputText}>
          {selectedCity || placeholder}
        </ThemedText>

        {selectedCity ? (
          <TouchableOpacity onPress={() => onSelect('')}>
            <MaterialCommunityIcons
              name="close-circle-outline"
              size={24}
              color="#333"
            />
          </TouchableOpacity>
        ) : (
          <MaterialCommunityIcons
            name={showList ? 'chevron-up' : 'chevron-down'}
            size={26}
            color="#555"
          />
        )}
      </TouchableOpacity>

      {/* City List */}
      {showList && (
        <View style={styles.listContainer}>
          <TextInput
            placeholder="Search city..."
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
            placeholderTextColor="#888"
          />
          <FlatList
            data={filteredCities}
            keyExtractor={(item) => item.id}
            nestedScrollEnabled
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
      )}
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: scaleHeight(12),
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(6),
  },
  dot: {
    width: scaleWidth(10),
    height: scaleWidth(10),
    borderRadius: scaleWidth(5),
    marginRight: scaleWidth(8),
  },
  label: {
    fontSize: scaleFont(17),
    fontWeight: '500',
    color: '#222',
  },
  inputBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1.5,
    borderColor: '#999',
    paddingVertical: scaleHeight(8),
  },
  inputText: {
    fontSize: scaleFont(18),
    fontWeight: '700',
    color: '#333',
  },
  listContainer: {
    marginTop: scaleHeight(10),
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    maxHeight: scaleHeight(220),
    backgroundColor: '#fff',
    paddingVertical: scaleHeight(6),
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginHorizontal: scaleWidth(10),
    marginBottom: scaleHeight(6),
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(6),
    fontSize: scaleFont(15),
  },
  cityItem: {
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(14),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cityName: {
    fontSize: scaleFont(16),
    fontWeight: '600',
    color: '#111',
  },
  cityDetails: {
    fontSize: scaleFont(14),
    color: '#666',
  },
});
