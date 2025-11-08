
import ThemedText from '@/components/themed/ThemedText';
import ThemedView from '@/components/themed/ThemedView';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState, useEffect } from 'react';
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native';

type Props = {
  date: Date;                     // controlled by parent
  onDateChange: (d: Date) => void; // notify parent
};

export default function PickupDateTime({ date, onDateChange }: Props) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  // ensure +1 day is set on initial render or whenever `date` changes
  useEffect(() => {
    const nextDay = new Date(date);
    nextDay.setDate(nextDay.getDate() + 1);
    onDateChange(nextDay);
  }, []);

  const handleDateChange = (_: any, selected?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selected) onDateChange(selected);
  };

  const handleTimeChange = (_: any, selected?: Date) => {
    setShowTimePicker(Platform.OS === 'ios');
    if (selected) onDateChange(selected);
  };

  const formattedDate = date.toISOString().split('T')[0]; // YYYY-MM-DD
  const formattedTime = `${date
    .getHours()
    .toString()
    .padStart(2, '0')}:${date
    .getMinutes()
    .toString()
    .padStart(2, '0')} hrs`;

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>Pickup Date and Time:</ThemedText>

      <TouchableOpacity
        style={styles.dateTimeContainer}
        onPress={() => {
          setShowDatePicker(true);
          setShowTimePicker(true);
        }}
      >
        <ThemedText style={styles.text}>{formattedDate}</ThemedText>
        <ThemedText style={[styles.text, { marginLeft: scaleWidth(99) }]}>
          {formattedTime}
        </ThemedText>
        <View style={styles.underline} />
      </TouchableOpacity>

      {/* Date picker */}
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="spinner"
          onChange={handleDateChange}
        />
      )}

      {/* Time picker */}
      {showTimePicker && (
        <DateTimePicker
          value={date}
          mode="time"
          display="spinner"
          onChange={handleTimeChange}
          minuteInterval={1}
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
