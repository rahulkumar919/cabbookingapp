import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,

  TextInput,
  ImageBackground,
} from 'react-native';

import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '@/shared/theme/scaling.constant';
import { Feather, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import customColors from '@/shared/theme/style.constant';

import ThemedText from './themed/ThemedText';
import ThemedView from './themed/ThemedView';

interface HeaderProps {
  screen:
    | 'RoundTrip'
    | 'OneWayTrip'
    | 'AirportTransfer'
    | 'LocalTrip'
    | 'RoundTripBuyScreen'
    | 'OneWayBuyTripScreen'
    | 'LocalTripBuyScreen'
    | 'AirportTransferBuyScreen'
    | 'MyTrip'
    | 'TripPlanner '
    | 'FAQ'
    | 'ReferAndEarn'
    | 'PrivacyPolicy'
    | 'RefundPolicy'
    | 'TermsAndCondition'
    | 'ContactUs';
  cars: string;

  subtitle?: string;
  onSubtitleChange?: (text: string) => void;
  backgroundImage?: any;
}

interface HeaderConfig {
  title: string;
  showBack: boolean;
  showShare: boolean;
  showCars: boolean;
  showBackground: boolean;
  showCarIcon: boolean;
}

export default function BuyHeaderSection({
  screen,
  cars,
  subtitle = '',
  onSubtitleChange,
  backgroundImage,
}: HeaderProps) {
  const navigation = useNavigation();

  // ✅ Screen configuration
  const config: Record<string, HeaderConfig> = {
    RoundTrip: {
      title: 'Trip Details',
      showBack: true,
      showShare: false,
      showCars: true,
      showBackground: true,
      showCarIcon: true,
    },
    RoundTripBuyScreen: {
      title: 'Round Trip Buy Screen Buy Screen',
      showBack: true,
      showShare: true,
      showCars: true,
      showBackground: true,
      showCarIcon: false,
    },
    LocalTripBuyScreen: {
      title: 'LocalTripBuyScreen',
      showBack: true,
      showShare: true,
      showCars: true,
      showBackground: false,
      showCarIcon: false,
    },
    OneWayBuyTripScreen: {
      title: 'OneWayBuyTripScreen',
      showBack: true,
      showShare: true,
      showCars: true,
      showBackground: false,
      showCarIcon: false,
    },
    AirportTransferBuyScreen: {
      title: ' AirportTransferBuyScreen',
      showBack: true,
      showShare: true,
      showCars: true,
      showBackground: false,
      showCarIcon: false,
    },
     MyTrip: {
      title: ' My Trips',
      showBack: true,
      showShare: false,
      showCars: false,
      showBackground: false,
      showCarIcon: false,
    },
    OneWayTrip: {
      title: 'Trip Details',
      showBack: true,
      showShare: false,
      showCars: true,
      showBackground: true,
      showCarIcon: true,
    },
    AirportTransfer: {
      title: 'Trip Details',
      showBack: true,
      showShare: false,
      showCars: false,
      showBackground: true,
      showCarIcon: true,
    },
    LocalTrip: {
      title: 'Trip Details',
      showBack: true,
      showShare: false,
      showCars: false,
      showBackground: true,
      showCarIcon: true,
    },
      FAQ: {
      title: 'FAQ',
      showBack: true,
      showShare: false,
      showCars: false,
      showBackground: true,
      showCarIcon: false,
    },
      ReferAndEarn: {
      title: 'Refer & Earn',
      showBack: true,
      showShare: false,
      showCars: false,
      showBackground: true,
      showCarIcon: false,
    },
  };

  const { title, showBack, showShare, showCars, showBackground, showCarIcon } =
    config[screen];

  const HeaderContent = () => (
    <ThemedView style={styles.contentContainer}>
      {/* Header Row */}
      <ThemedView style={styles.headerContainer}>
        {/* Back Button */}
        {showBack ? (
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back-outline"
              size={scaleFont(26)}
              color="#000"
            />
          </TouchableOpacity>
        ) : (
          <ThemedView style={{ width: scaleWidth(40) }} />
        )}

        {/* Title & Subtitle */}
        <ThemedView style={styles.titleContainer}>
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
        </ThemedView>

        {/* Share Button */}
        {showShare ? (
          <TouchableOpacity style={styles.shareButton}>
            <Feather
              name="share-2"
              size={scaleFont(26)}
              color={backgroundImage ? '#fff' : '#000'}
            />
          </TouchableOpacity>
        ) : (
          <ThemedView style={{ width: scaleWidth(40) }} />
        )}
      </ThemedView>

      {/* ✅ Conditional Center Car Icon */}
      {showCarIcon && (
        <ThemedView style={styles.centerIconContainer}>
          <FontAwesome5 name="car" size={scaleFont(50)} color="#000000" />
        </ThemedView>
      )}

      {/* ✅ Conditional Countries List */}
      {showCars && (
        <ThemedView style={styles.listContainer}>
          {/* <FlatList
            data={countries}
            keyExtractor={(item, index) => item + index}
            renderItem={({ item }) => (
              <ThemedText style={styles.countryText}>{item}</ThemedText>
            )}
          /> */}
          <ThemedText style={styles.timeText}>{cars}</ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );

  return showBackground && backgroundImage ? (
    <ImageBackground
      source={backgroundImage}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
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
    color: customColors.gray500,
    marginTop: scaleHeight(-10),
  },
});
