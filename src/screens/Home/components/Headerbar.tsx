import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet } from 'react-native';
// import { Menu } from 'lucide-react-native';
import { scaleWidth } from '@/theme/scaling.constant';
import loginpage from '@/assets/images/loginpage.jpeg';
import { EvilIcons } from '@expo/vector-icons';
export default function HeaderBar({ onMenuPress }: { onMenuPress: () => void }) {
  return (
    <View style={styles.headerRow}>
      <TouchableOpacity onPress={onMenuPress}>
        <EvilIcons name='navicon' size={28} color="#333" />
      </TouchableOpacity>

      <Image
        source={loginpage}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(16),
    marginTop: scaleWidth(20),
  },
  logo: {
    width: scaleWidth(60),
    height: scaleWidth(40),
  },
});
