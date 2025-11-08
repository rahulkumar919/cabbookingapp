
import ThemedText from '@/components/themed/ThemedText';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

export default function HeaderSection() {
  const navigation = useNavigation();

  return (
    <View style={styles.headerContainer}>
      {/* Top Row: Back Button, Version, Share Button */}
      <View style={styles.topRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left-circle" size={scaleFont(30)} color="#000000" />
        </TouchableOpacity>
   <ThemedText style={styles.heading}>My Profile</ThemedText>
        <TouchableOpacity style={styles.shareButton}>
          <Feather name="share-2" size={scaleFont(30)} color="#000000" />
        </TouchableOpacity>
      </View>
      {/* Heading */}
   
          <ThemedText style={styles.versionText}>Version: 9.1</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingTop: scaleHeight(30),
    paddingBottom: scaleHeight(20),
    paddingHorizontal: scaleWidth(20),

    justifyContent: 'center',
    zIndex: 1, // Ensure header is below profile image
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: scaleHeight(10),
  },
  backButton: {
    marginRight: scaleWidth(12),
  },
  shareButton: {
    marginLeft: scaleWidth(12),
  },
  versionText: {
    fontSize: scaleFont(12),
    color: '#333333',
        textAlign: 'center',
    // fontWeight: '400',
  },
  heading: {
    fontSize: scaleFont(26),
    // fontWeight: '300',
    color: '#333333',
    textAlign: 'center',
  },
});