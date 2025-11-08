
import ThemedText from '@/components/themed/ThemedText';
import ThemedView from '@/components/themed/ThemedView';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import React, { JSX, useState } from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface Item {
  id: string;
  name: string;
}

interface MultiSelectProps {
  label: string;
  items: Item[];
  selectedItems: string[];
  onSelect: (items: string[]) => void;
  placeholder?: string;
  customContent?: JSX.Element;
}

export const MultiSelect: React.FC<MultiSelectProps> = ({
  label,
  items,
  selectedItems,
  onSelect,
  placeholder = 'Select options',
  customContent,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');

  const handleSelect = (itemName: string) => {
    const updatedItems = selectedItems.includes(itemName)
      ? selectedItems.filter((item) => item !== itemName)
      : [...selectedItems, itemName];
    onSelect(updatedItems);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>{label}</ThemedText>
      <TouchableOpacity
        style={styles.inputBox}
        onPress={() => setShowModal(true)}
      >
        <ThemedText style={styles.inputText}>
          {selectedItems.length > 0
            ? selectedItems.join(', ')
            : placeholder}
        </ThemedText>
        {customContent}
      </TouchableOpacity>
      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.searchRow}>
              <TextInput
                placeholder="Search..."
                value={search}
                onChangeText={setSearch}
                style={styles.searchInput}
              />
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={items.filter((item) =>
                item.name.toLowerCase().includes(search.toLowerCase())
              )}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.item}
                  onPress={() => handleSelect(item.name)}
                >
                  <View style={styles.dotContainer}>
                    <View
                      style={[
                        styles.dot,
                        {
                          backgroundColor: selectedItems.includes(item.name)
                            ? customColors.main
                            : '#ccc',
                        },
                      ]}
                    />
                  </View>
                  <ThemedText style={styles.itemText}>{item.name}</ThemedText>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: scaleHeight(12),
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
  },
  cancelText: {
    fontSize: scaleFont(15),
    fontWeight: '500',
    marginLeft: scaleWidth(12),
    color: 'red',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: scaleHeight(12),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemText: {
    fontSize: scaleFont(16),
    fontWeight: '600',
  },
  dotContainer: {
    marginRight: scaleWidth(12),
  },
  dot: {
    width: scaleWidth(16),
    height: scaleHeight(16),
    borderRadius: scaleWidth(8),
  },
});