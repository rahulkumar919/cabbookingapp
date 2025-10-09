import { ThemedText, ThemedView } from '@/components/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function ReturnDate() {
  const [date, setDate] = useState(new Date('2025-10-07T06:00:00'));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const handleDateChange = (_event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios'); 
    if (selectedDate) setDate(selectedDate);
  };

  const handleTimeChange = (_event: any, selectedTime?: Date) => {
    setShowTimePicker(Platform.OS === 'ios');
    if (selectedTime) setDate(selectedTime);
  };

  const formattedDate = date.toISOString().split('T')[0]; // YYYY-MM-DD
  const formattedTime = `${date.getHours().toString().padStart(2, '0')}:${date
    .getMinutes()
    .toString()
    .padStart(2, '0')} hrs`;

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>Return Date :</ThemedText>

      <TouchableOpacity style={styles.dateTimeContainer} onPress={() => {setShowDatePicker(true); setShowTimePicker(true);}}>
        <ThemedText style={styles.text}>{formattedDate}</ThemedText>
        {/* <ThemedText style={[styles.text, { marginLeft: scaleWidth(99) }]}>{formattedTime}</ThemedText> */}
        <View style={styles.underline} />
      </TouchableOpacity>

      {/* DateTime Pickers */}
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="spinner"
          onChange={handleDateChange}
        />
      )}

      {/* {showTimePicker && (
        <DateTimePicker
          value={date}
          mode="time"
          display="spinner"
          onChange={handleTimeChange}
          minuteInterval={1}
        />
      )} */}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
  paddingHorizontal: scaleWidth(16), // padding inside, not margin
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
    height: scaleWidth(1),
    backgroundColor:'#ddd9d9',
    width: '100%',
  },
});
