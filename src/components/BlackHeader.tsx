import React from 'react';
import {  TouchableOpacity, StyleSheet } from 'react-native';
import { EvilIcons } from '@expo/vector-icons';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import ThemedView from './themed/ThemedView';
import ThemedText from './themed/ThemedText';

interface HeaderBarProps {
  title: string;
  onMenuPress?: () => void;
}

const BlackHeaderBar: React.FC<HeaderBarProps> = ({ title, onMenuPress }) => {
  return (
    <ThemedView style={styles.container}>
      {/* Left - Menu icon */}
      <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
        <EvilIcons name="navicon" size={30} color="#fff" />
      </TouchableOpacity>

      {/* Middle - Title */}
      <ThemedText style={styles.title}>{title}</ThemedText>

      {/* Right - Placeholder to keep title centered */}
      <ThemedView style={styles.rightPlaceholder} />
    </ThemedView>
  );
};

export default BlackHeaderBar;
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000', // black background
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(16),
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  menuButton: {
    padding: scaleWidth(3),
  },
  title: {
    color: '#fff',
    fontSize: scaleFont(18),
    fontWeight: '700',
    textAlign: 'center',
    flex: 1,
  },
  rightPlaceholder: {
    width: scaleWidth(36),
  },
});
