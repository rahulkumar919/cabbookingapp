import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
  TextInput,
  ScrollView,
} from 'react-native';
import { AntDesign, Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { ThemedText, ThemedView } from '@/components/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/theme/scaling.constant';

export default function CitySelector() {
  const [showModal, setShowModal] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [viaCities, setViaCities] = useState<string[]>([]);

  const cities = [
    { id: '1', name: 'Bangalore', state: 'Karnataka', pincode: '560001' },
    { id: '2', name: 'Mumbai', state: 'Maharashtra', pincode: '400001' },
    { id: '3', name: 'Delhi', state: 'Delhi', pincode: '110001' },
    { id: '4', name: 'Jaipur', state: 'Rajasthan', pincode: '302001' },
       { id: '1', name: 'Bangalore', state: 'Karnataka', pincode: '560001' },
    { id: '2', name: 'Mumbai', state: 'Maharashtra', pincode: '400001' },
    { id: '3', name: 'Delhi', state: 'Delhi', pincode: '110001' },
    { id: '4', name: 'Jaipur', state: 'Rajasthan', pincode: '302001' },
  ];

  const handleSelectCity = (cityName: string) => {
    if (activeField === 'from') setFromCity(cityName);
    else if (activeField === 'to') setToCity(cityName);
    else if (activeField?.startsWith('via')) {
      const index = parseInt(activeField.split('-')[1]);
      const newVia = [...viaCities];
      newVia[index] = cityName;
      setViaCities(newVia);
    }
    setShowModal(false);
    setActiveField(null);
    setSearch('');
  };

  const handleClearCity = (field: string, index?: number) => {
    if (field === 'from') setFromCity('');
    else if (field === 'to') setToCity('');
    else if (field === 'via' && index !== undefined) {
      const newVia = [...viaCities];
      newVia.splice(index, 1);
      setViaCities(newVia);
    }
  };

  const handleAddMoreCity = () => {
    const newIndex = viaCities.length;
    setViaCities((prev) => [...prev, '']);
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
        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => {
            setActiveField(field + (index !== undefined ? `-${index}` : ''));
            setShowModal(true);
          }}
        >
          <ThemedText style={styles.inputText}>
            {value || (label === 'From' ? 'Pickup City' : 'Destination City')}
          </ThemedText>
          {value ? (
            <TouchableOpacity onPress={() => handleClearCity(field, index)}>
              <MaterialCommunityIcons name="close-circle-outline" size={28} color="#333" />
            </TouchableOpacity>
          ) : null}
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      {(fromCity || toCity || viaCities.length > 0) && (
        <ThemedText style={styles.itineraryText}>Your Itinerary:</ThemedText>
      )}
      <ScrollView
        showsVerticalScrollIndicator={true} // Enable scroll indicator for visibility
        // contentContainerStyle={styles.scrollContent}
      >
        {renderCityInput('From', 'from', fromCity, '#000')}
        {viaCities.map((city, index) =>
          renderCityInput('Via', 'via', city, '#999', index)
        )}
        {renderCityInput('To', 'to', toCity, '#999')}
        {fromCity && (
          <TouchableOpacity
            style={styles.addCityButton}
            onPress={handleAddMoreCity}
          >
            <MaterialIcons name="add-location" size={24} color="#fdb813" />
            <Text style={styles.addCityText}>Add More City</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.searchRow}>
              <TextInput
                placeholder="Search city..."
                value={search}
                onChangeText={setSearch}
                style={styles.searchInput}
              />
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={cities.filter((item) =>
                item.name.toLowerCase().includes(search.toLowerCase())
              )}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.cityItem}
                  onPress={() => handleSelectCity(item.name)}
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
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    // marginVertical: scaleHeight(12),
    flex: 1, // Allow container to grow with content
  },
  itineraryText: {
    fontSize: scaleFont(16),
    fontWeight: '600',
    marginBottom: scaleHeight(8),
  },
//   scrollContent: {
//     paddingBottom: scaleHeight(20), // Add padding to ensure content is not cut off
//   },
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
    borderRadius: scaleWidth(8), // half of width/height to make it circular
  },
  dottedLineBelow: {
    width: 1,
    height: scaleHeight(50),
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#aaa',
    marginTop: scaleHeight(4),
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
  addCityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: scaleHeight(14),
    borderWidth: 2,
    borderColor: '#fdb813',
    backgroundColor: '#000',
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(28),
  },
  addCityText: {
    marginLeft: scaleWidth(6),
    fontSize: scaleFont(15),
    fontWeight: '500',
    color: '#fdb813',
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