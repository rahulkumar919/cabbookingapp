import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { EvilIcons } from '@expo/vector-icons';
import { scaleWidth } from '@/shared/theme/scaling.constant';

interface HeaderBarProps {
  title: string;
  onMenuPress?: () => void;
}

const BlackHeaderBar: React.FC<HeaderBarProps> = ({ title, onMenuPress }) => {
  return (
    <View style={styles.container}>
      {/* Left - Menu icon */}
      <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
        <EvilIcons name="navicon" size={30} color="#fff" />
      </TouchableOpacity>

      {/* Middle - Title */}
      <Text style={styles.title}>{title}</Text>

      {/* Right - Placeholder to keep title centered */}
      <View style={styles.rightPlaceholder} />
    </View>
  );
};

export default BlackHeaderBar;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000', // black background
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: scaleWidth(12),
    paddingHorizontal: scaleWidth(16),
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  menuButton: {
    padding: scaleWidth(3),
  },
  title: {
    color: '#fff',
    fontSize: scaleWidth(18),
    fontWeight: '700',
    textAlign: 'center',
    flex: 1,
  },
  rightPlaceholder: {
    width: scaleWidth(36),
  },
});
