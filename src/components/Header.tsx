import { ThemedText } from '@/components/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View, FlatList, TextInput } from 'react-native';

interface HeaderProps {
  screen: 'RoundTrip' | 'OneWayTrip' | 'AirportTransfer' | 'LocalTrip';
  countries: string[]; // list of selected countries
  time: string; // selected time info
  subtitle?: string; // optional subtitle
  onSubtitleChange?: (text: string) => void; // callback for subtitle input
}

interface HeaderConfig {
  title: string;
  showBack: boolean;
  showShare: boolean;
}

export default function HeaderSection({ screen, countries, time, subtitle = '', onSubtitleChange }: HeaderProps) {
  const navigation = useNavigation();

  // Config for different screens
  const config: Record<string, HeaderConfig> = {
    RoundTrip: { title: 'Trip Details', showBack: true, showShare: false },
    OneWayTrip: { title: 'Trip Details', showBack: true, showShare: false },
    AirportTransfer: { title: 'Trip Details', showBack: true, showShare: false },
    LocalTrip: { title: 'Trip Details', showBack: true, showShare: false },
  };

  const { title, showBack, showShare } = config[screen];

  return (
    <View style={styles.container}>
      {/* Header Row */}
      <View style={styles.headerContainer}>
        {showBack ? (
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back-outline" size={scaleFont(30)} color="black" />
          </TouchableOpacity>
        ) : <View style={{ width: scaleFont(30) }} />}

        <View style={{ flex: 1, alignItems: 'center' }}>
          <ThemedText style={styles.heading}>{title}</ThemedText>
          <TextInput
            value={subtitle}
            onChangeText={onSubtitleChange}
            placeholder="Enter subtitle"
            placeholderTextColor="#cccccc"
            style={styles.subtitleInput}
          />
        </View>

        {showShare ? (
          <TouchableOpacity style={styles.shareButton}>
            <Feather name="share-2" size={scaleFont(30)} color="#ffffff" />
          </TouchableOpacity>
        ) : <View style={{ width: scaleFont(30) }} />}
      </View>

      {/* List of countries */}
      <View style={styles.listContainer}>
        <FlatList
          data={countries}
          keyExtractor={(item, index) => item + index}
          renderItem={({ item }) => (
            <ThemedText style={styles.countryText}>{item}</ThemedText>
          )}
        />
        <ThemedText style={styles.timeText}>{time}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: customColors.main,
    paddingBottom: scaleHeight(20),
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(20),
    paddingTop: scaleHeight(30),
    paddingBottom: scaleHeight(10),
  },
  backButton: {
    marginRight: scaleWidth(10),
    marginTop:scaleWidth(-70)
  },
  shareButton: {
    marginLeft: scaleWidth(12),
  },
  heading: {
    fontSize: scaleFont(36),
    color: '#000000',
    fontWeight: '400',
  },
  subtitleInput: {
    marginTop: scaleHeight(5),
    fontSize: scaleFont(16),
    color: customColors.gray300,
    backgroundColor:'black',
borderRadius:scaleWidth(30),
    width: scaleWidth(150),
    textAlign: 'center',
    paddingVertical: scaleHeight(5),
  },
  listContainer: {
    marginTop: scaleHeight(10),
    paddingHorizontal: scaleWidth(20),
  },
  countryText: {
    fontSize: scaleFont(16),
    color: '#000000',
    marginVertical: scaleHeight(2),
  },
  timeText: {
        textAlign: 'center',
    fontSize: scaleFont(16),
    color: '#000000',
    marginTop: scaleHeight(10),

  },
});
