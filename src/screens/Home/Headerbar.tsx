import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet } from 'react-native';
// import { Menu } from 'lucide-react-native';
import { scaleWidth } from '@/theme/scaling.constant';
import logo from '@/assets/images/taxi.png';
import { EvilIcons } from '@expo/vector-icons';
export default function HeaderBar({ onMenuPress }: { onMenuPress: () => void }) {
  return (
    <View style={styles.headerRow}>
      <TouchableOpacity onPress={onMenuPress}>
        <EvilIcons name='navicon' size={40} color="#333" />
      </TouchableOpacity>

  <Image
  source={logo}
  style={styles.logo}
  resizeMode="center"
/>

    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // paddingHorizontal: scaleWidth(16),
    marginTop: scaleWidth(20),
  },
  logo: {
    width: scaleWidth(120),  // original width of your logo
    height: scaleWidth(60),  
    marginLeft:scaleWidth(200)// original height ratio

  },
});
