
import ThemedText from '@/components/themed/ThemedText';
import ThemedTouchable from '@/components/themed/TouchableOpacity';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';

import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface LogOutButtonProps {
  text?: string;
  navigateTo?: string;
}

export default function ChangePasswordButton({
  text = 'Change Password',
  navigateTo,
}: LogOutButtonProps) {
  const navigation = useNavigation<any>();

  const handlePress = () => {
    if (navigateTo) {
      navigation.navigate(navigateTo);
    } else {
      // handle logout logic here
      console.log('Logged out');
    }
  };

  return (
    <ThemedTouchable style={styles.button} onPress={handlePress}>
      <View style={styles.inner}>
        <ThemedText style={styles.text}>{text}</ThemedText>
        {/* <MaterialIcons
          name="exit-to-app"
          size={scaleFont(24)}
          color="#000"
          style={styles.icon}
        /> */}
      </View>
    </ThemedTouchable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: customColors.main,
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(20),
    marginTop: scaleHeight(10), // space below menu list
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  text: {
    color: '#000',
    fontSize: scaleFont(16),
    fontWeight: '500',
    marginRight: scaleWidth(8),
  },
  icon: {
    marginTop: scaleHeight(2),
  },
});
