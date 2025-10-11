import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  FlatList,
  TextInput,
  ImageBackground,
} from 'react-native';
import { ThemedText } from '@/components/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import { Feather, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import LoginImage from '@/assets/images/Loginperfect.png';

interface HeaderProps {
  screen: 'RoundTrip' | 'OneWayTrip' | 'AirportTransfer' | 'LocalTrip' | 'RoundTripBuyScreen';
  countries: string[];
  time: string;
  subtitle?: string;
  onSubtitleChange?: (text: string) => void;
}

interface HeaderConfig {
  title: string;
  showBack: boolean;
  showShare: boolean;
  showCountries: boolean;
  showBackground: boolean;
  showCarIcon: boolean;
}

export default function BuyHeaderSection({
  screen,
  countries,
  time,
  subtitle = '',
  onSubtitleChange,
}: HeaderProps) {
  const navigation = useNavigation();

  // ✅ Screen configuration
  const config: Record<string, HeaderConfig> = {
    RoundTrip: {
      title: 'Trip Details',
      showBack: true,
      showShare: false,
      showCountries: true,
      showBackground: true,
      showCarIcon: true,
    },
    RoundTripBuyScreen: {
      title: 'RoundTripBuyScreen',
      showBack: true,
      showShare: true,
      showCountries: false,
      showBackground: false,
      showCarIcon: false,
    },
    OneWayTrip: {
      title: 'Trip Details',
      showBack: true,
      showShare: false,
      showCountries: true,
      showBackground: true,
      showCarIcon: true,
    },
    AirportTransfer: {
      title: 'Trip Details',
      showBack: true,
      showShare: false,
      showCountries: false,
      showBackground: true,
      showCarIcon: true,
    },
    LocalTrip: {
      title: 'Trip Details',
      showBack: true,
      showShare: false,
      showCountries: false,
      showBackground: true,
      showCarIcon: true,
    },
  };

  const { title, showBack, showShare, showCountries, showBackground, showCarIcon } = config[screen];

  const HeaderContent = () => (
    <View style={styles.contentContainer}>
      {/* Header Row */}
      <View style={styles.headerContainer}>
        {/* Back Button */}
        {showBack ? (
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back-outline" size={scaleFont(26)} color="#000" />
          </TouchableOpacity>
        ) : (
          <View style={{ width: scaleWidth(40) }} />
        )}

        {/* Title & Subtitle */}
        <View style={styles.titleContainer}>
          <ThemedText style={styles.heading}>{title}</ThemedText>
          {onSubtitleChange && (
            <TextInput
              value={subtitle}
              onChangeText={onSubtitleChange}
              placeholder="Enter subtitle"
              placeholderTextColor="#cccccc"
              style={styles.subtitleInput}
            />
          )}
        </View>

        {/* Share Button */}
        {showShare ? (
          <TouchableOpacity style={styles.shareButton}>
            <Feather
              name="share-2"
              size={scaleFont(26)}
              color={showBackground ? '#fff' : '#000'}
            />
          </TouchableOpacity>
        ) : (
          <View style={{ width: scaleWidth(40) }} />
        )}
      </View>

      {/* ✅ Conditional Center Car Icon */}
      {showCarIcon && (
        <View style={styles.centerIconContainer}>
          <FontAwesome5 name="car" size={scaleFont(50)} color="#000000" />
        </View>
      )}

      {/* ✅ Conditional Countries List */}
      {showCountries && (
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
      )}
    </View>
  );

  return showBackground ? (
    <ImageBackground source={LoginImage} style={styles.backgroundImage} resizeMode="cover">
      <HeaderContent />
    </ImageBackground>
  ) : (
    <HeaderContent />
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    width: '100%',
    paddingBottom: scaleHeight(20),
  },
  contentContainer: {
    paddingBottom: scaleHeight(20),
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleHeight(25),
    paddingBottom: scaleHeight(10),
  },
  backButton: {
    width: scaleWidth(40),
    height: scaleWidth(40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButton: {
    width: scaleWidth(40),
    height: scaleWidth(40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: scaleFont(18),
    color: '#000',
    fontWeight: '600',
    textAlign: 'center',
  },
  subtitleInput: {
    marginTop: scaleHeight(4),
    fontSize: scaleFont(14),
    color: '#fff',
    backgroundColor: '#000',
    borderRadius: scaleWidth(20),
    width: scaleWidth(150),
    textAlign: 'center',
    paddingVertical: scaleHeight(4),
  },
  centerIconContainer: {
    alignItems: 'center',
    marginTop: scaleHeight(10),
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
