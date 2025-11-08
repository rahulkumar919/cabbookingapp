
import ThemedText from '@/components/themed/ThemedText';
import ThemedView from '@/components/themed/ThemedView';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

interface Item {
  id: string;
  name: string;
  details?: string;
}

interface InlineSingleSelectProps {
  label: string;
  items: Item[];
  selectedItem: string;
  onSelect: (item: string) => void;
}

export const InlineSingleSelect: React.FC<InlineSingleSelectProps> = ({
  label,
  items,
  selectedItem,
  onSelect,
}) => {
  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>{label}</ThemedText>

      <View style={styles.listContainer}>
        {items.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.item}
            onPress={() => onSelect(item.name)}
          >
            <View
              style={[
                styles.checkbox,
                {
                  borderColor:
                    selectedItem === item.name ? customColors.main: customColors.main,
                },
              ]}
            >
              {selectedItem === item.name && (
                <View style={styles.checkboxDot} />
              )}
            </View>

            <View style={styles.textContainer}>
              <ThemedText style={styles.itemText}>{item.name}</ThemedText>
              {item.details && (
                <ThemedText style={styles.itemDetails}>
                  {item.details}
                </ThemedText>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>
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
  listContainer: {
    // borderWidth: 1,
    // borderColor: '#ccc',
    borderRadius: scaleWidth(8),
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(6),
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: scaleHeight(10),
    // borderBottomWidth: 1,
    // borderBottomColor: '#eee',
  },
  textContainer: {
    flex: 1,
  },
  itemText: {
    fontSize: scaleFont(16),
    fontWeight: '600',
  },
  itemDetails: {
    fontSize: scaleFont(14),
    color: '#555',
  },
  checkbox: {
    width: scaleWidth(20),
    height: scaleHeight(20),
    borderRadius: scaleWidth(10),
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scaleWidth(10),
  },
  checkboxDot: {
    width: scaleWidth(10),
    height: scaleHeight(10),
    borderRadius: scaleWidth(5),
    backgroundColor: customColors.main,
  },
});
