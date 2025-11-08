
import ThemedText from '@/components/themed/ThemedText';
import ThemedView from '@/components/themed/ThemedView';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useEffect, useState } from 'react';
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native';

type Props = {
  date: Date;
  onDateChange: (d: Date) => void;
};

export default function ReturnDate({ date, onDateChange }: Props) {
  const [showDatePicker, setShowDatePicker] = useState(false);

  // ⬇️ Automatically set +1 day when the component mounts
  useEffect(() => {
    const nextDay = new Date(date);
    nextDay.setDate(nextDay.getDate() + 1);
    onDateChange(nextDay);
  }, []);

  const handleDateChange = (_: any, selected?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selected) onDateChange(selected);
  };

  const formattedDate = date.toISOString().split('T')[0]; // YYYY-MM-DD

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>Return Date :</ThemedText>

      <TouchableOpacity
        style={styles.dateTimeContainer}
        onPress={() => setShowDatePicker(true)}
      >
        <ThemedText style={styles.text}>{formattedDate}</ThemedText>
        <View style={styles.underline} />
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="spinner"
          onChange={handleDateChange}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scaleWidth(16),
    width: '100%',
  },
  label: {
    fontSize: scaleFont(20),
    fontWeight: '200',
    marginBottom: scaleHeight(8),
    color: '#000',
  },
  dateTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    paddingBottom: scaleHeight(10),
  },
  text: {
    fontSize: scaleFont(16),
    fontWeight: '700',
    margin: scaleHeight(4),
    color: '#000',
  },
  underline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: 1,
    backgroundColor: '#ddd9d9',
    width: '100%',
  },
});
