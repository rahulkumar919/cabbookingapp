import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';

interface SubItem {
  text: string;
}

interface ListItem {
  heading: string;
  subItems?: SubItem[];
}

interface ListSectionProps {
  data: ListItem[];
}

export default function FaqList({ data }: ListSectionProps) {
  return (
    <View style={styles.container}>
      {data.map((item, index) => (
        <View key={index} style={styles.itemContainer}>
          {/* Main Heading */}
          <Text style={styles.heading}>
            {index + 1}. {item.heading}
          </Text>

          {/* Unordered Sublist */}
          {item.subItems?.map((sub, subIndex) => (
            <View key={subIndex} style={styles.subItemRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.subText}>{sub.text}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // paddingHorizontal: scaleWidth(16),
    paddingVertical: scaleHeight(12),
    backgroundColor: customColors.white,
  },
  itemContainer: {
    marginBottom: scaleHeight(16),
  },
  heading: {
    fontSize: scaleFont(18),
    // fontWeight: 'bold',
    color: '#000',
    marginBottom: scaleHeight(6),
  },
  subItemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginLeft: scaleWidth(20),
    marginBottom: scaleHeight(4),
  },
  bullet: {
    fontSize: scaleFont(18),
    color: '#000',
    marginRight: scaleWidth(8),
  },
  subText: {
    flex: 1,
    fontSize: scaleFont(15),
    color: '#333',
    flexWrap: 'wrap',
  },
});
