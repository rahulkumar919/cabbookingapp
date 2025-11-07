import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
// import { Menu } from 'lucide-react-native';
import logo from '@/assets/images/joincabhomelogo.png';
import { scaleWidth } from '@/shared/theme/scaling.constant';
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
    width: scaleWidth(110),  // original width of your logo
    height: scaleWidth(60),  
    marginLeft:scaleWidth(200)// original height ratio

  },
});
