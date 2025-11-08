
import ThemedText from '@/components/themed/ThemedText';
import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

export default function HeaderSection() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.headerContainer}>
      {/* Top Row: Back arrow + "Build Your" */}
      <View style={styles.topRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left-circle" size={scaleFont(30)} color="#000000" />
        </TouchableOpacity>
        <ThemedText style={styles.headingTop}>Build Your</ThemedText>
      </View>

      {/* Profile */}
      <ThemedText style={styles.headingBottom}>Profile</ThemedText>

      {/* Subtext */}
      <ThemedText style={styles.subText}>It will take 2 mins</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingTop: scaleHeight(30), // reduced top space
    paddingBottom: scaleHeight(80), // increased bottom space
    paddingHorizontal: scaleWidth(20),
    backgroundColor: customColors.main,
    justifyContent: 'center',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    // marginBottom: scaleHeight(8),
  },
  backButton: {
    marginRight: scaleWidth(12),
  },
  headingTop: {
    fontSize: scaleFont(32),
    fontWeight: '300',
    color: '#333333',
  },
  headingBottom: {
    fontSize: scaleFont(32),
    fontWeight: '100',
    color: '#333333',
    // textAlign: 'left',
    marginLeft: scaleWidth(40),
  },
  subText: {
    fontSize: scaleFont(18),
    color: '#333333',
    textAlign: 'center',
    // marginTop: scaleHeight(20),
  },
});

