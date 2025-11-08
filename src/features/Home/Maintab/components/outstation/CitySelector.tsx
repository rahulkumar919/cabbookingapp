import React, { useEffect, useState} from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Text,
  Modal,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';

import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import { useCitySearch } from '@/services/fetchcities';
import customColors from '@/shared/theme/style.constant';
import ThemedText from '@/components/themed/ThemedText';
import ThemedView from '@/components/themed/ThemedView';
type CitySelectorProps = {
  onCityDataChange: (data: {
    fromCity: string;
    toCity: string;
    fromCoordinates?: { lat: number; lng: number };
    toCoordinates?: { lat: number; lng: number };
  }) => void;
};

export default function CitySelector({ onCityDataChange }: CitySelectorProps) {
  const [showModal, setShowModal] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [search, setSearch] = useState('');
const { suggestions, fetchCities } = useCitySearch(); // ✅ Use the hook

  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [viaCities, setViaCities] = useState<string[]>([]);
  const [selectedCoords, setSelectedCoords] = useState<any>({
    from: null,
    to: null,
    via: [],
  });
  useEffect(() => {
    onCityDataChange({
      fromCity,
      toCity,
      fromCoordinates: selectedCoords.from ?? undefined,
      toCoordinates: selectedCoords.to ?? undefined,
    });
  }, [fromCity, toCity, selectedCoords.from, selectedCoords.to]);

 

  const handleSearchChange = (text: string) => {
    setSearch(text);
    fetchCities(text);
  };

  const handleSelectCity = (place: any) => {
    const cityName = place.display_name;
 const coordinates = { lat: place.lat, lng: place.lng };

    console.log('📍 Selected:', cityName);
    console.log('➡️ Coordinates:', coordinates);

    if (activeField === 'from') {
      setFromCity(cityName);
      setSelectedCoords((prev: any) => ({ ...prev, from: coordinates }));
    } else if (activeField === 'to') {
      setToCity(cityName);
      setSelectedCoords((prev: any) => ({ ...prev, to: coordinates }));
    } else if (activeField?.startsWith('via')) {
      const index = parseInt(activeField.split('-')[1]);
      const newVia = [...viaCities];
      const newViaCoords = [...(selectedCoords.via || [])];
      newVia[index] = cityName;
      newViaCoords[index] = coordinates;
      setViaCities(newVia);
      setSelectedCoords((prev: any) => ({ ...prev, via: newViaCoords }));
    }

    setShowModal(false);
    setActiveField(null);
    setSearch('');
  };

const handleClearCity = (field: string, index?: number) => {
  if (field === 'from') {
    setFromCity('');
    setSelectedCoords((prev: any) => ({ ...prev, from: null }));
  } else if (field === 'to') {
    setToCity('');
    setSelectedCoords((prev: any) => ({ ...prev, to: null }));
  } 
  // ✅ Updated for VIA:
  else if (field === 'via' && index !== undefined) {
    setViaCities((prev) => prev.filter((_, i) => i !== index)); // removes the entire input
    setSelectedCoords((prev: any) => ({
      ...prev,
      via: (prev.via || []).filter((_: any, i: number) => i !== index),
    }));
  }
};


const handleAddMoreCity = () => {
  const newIndex = viaCities.length;
  setViaCities((prev) => [...prev, '']); // adds one empty slot → new input becomes visible
  setActiveField(`via-${newIndex}`);
  setShowModal(true);
};


  
const renderCityInput = (
  label: string,
  field: string,
  value: string,
  dotColor: string,
  index?: number
) => (
  <View style={styles.inputRow}>
    <View style={styles.dotContainer}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <View style={styles.dottedLineBelow} />
    </View>

    <View style={styles.textContainer}>
      <ThemedText style={styles.label}>{label}:</ThemedText>

      <View style={styles.inputBox}>
        <TouchableOpacity
          style={{ flex: 1 }}
          onPress={() => {
            setActiveField(field + (index !== undefined ? `-${index}` : ''));
            setShowModal(true);
          }}
        >
          <ThemedText style={styles.inputText}>
            {value || (label === 'From' ? 'Pickup City' : 'Destination City')}
          </ThemedText>
        </TouchableOpacity>

        {value ? (
          <TouchableOpacity onPress={() => handleClearCity(field, index)}>
            <MaterialCommunityIcons
              name="close-circle-outline"
              size={28}
              color="#333"
            />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  </View>
);

  return (
    <ThemedView style={styles.container}>
      {(fromCity || toCity || viaCities.length > 0) && (
        <ThemedText style={styles.itineraryText}>Your Itinerary:</ThemedText>
      )}

      <ScrollView showsVerticalScrollIndicator>
        {renderCityInput('From', 'from', fromCity, '#000')}
        {viaCities.map((city, index) =>
          renderCityInput('Via', 'via', city, '#999', index)
        )}
        {renderCityInput('To', 'to', toCity, '#999')}

        {fromCity && (
          <TouchableOpacity style={styles.addCityButton} onPress={handleAddMoreCity}>
            <MaterialIcons name="add-location" size={24} color={customColors.main} />
            <Text style={styles.addCityText}>Add More City</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* City search modal */}
      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.searchRow}>
              <TextInput
                placeholder="Search city..."
                value={search}
                onChangeText={handleSearchChange}
                style={styles.searchInput}
              />
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={suggestions}
              keyExtractor={(item) => item.place_id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.cityItem}
                  onPress={() => handleSelectCity(item)}
                >
                  <ThemedText style={styles.cityName}>
                    {item.display_name.split(',')[0]}
                  </ThemedText>
                  <ThemedText style={styles.cityDetails}>
                    {item.display_name}
                  </ThemedText>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
  },
  itineraryText: {
    fontSize: scaleFont(16),
    fontWeight: '600',
    marginBottom: scaleHeight(8),
  },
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
  inputText: { fontSize: scaleFont(18), fontWeight: '700', color: '#333' },
  addCityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: scaleHeight(14),
    borderWidth: 2,
    borderColor: customColors.main,
    backgroundColor: '#000',
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(28),
  },
  addCityText: {
    marginLeft: scaleWidth(6),
    fontSize: scaleFont(15),
    fontWeight: '500',
    color: customColors.main,
  },
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)' },
  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: scaleWidth(16),
    borderTopRightRadius: scaleWidth(16),
    padding: scaleWidth(16),
    height: '60%',
  },
  searchRow: { flexDirection: 'row', alignItems: 'center', marginBottom: scaleHeight(12) },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: scaleWidth(8),
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(8),
  },
  cancelText: { fontSize: scaleFont(15), fontWeight: '500', marginLeft: scaleWidth(12), color: 'red' },
  cityItem: { paddingVertical: scaleHeight(12), borderBottomWidth: 1, borderBottomColor: '#eee' },
  cityName: { fontSize: scaleFont(16), fontWeight: '600' },
  cityDetails: { fontSize: scaleFont(14), color: '#555' },
});
