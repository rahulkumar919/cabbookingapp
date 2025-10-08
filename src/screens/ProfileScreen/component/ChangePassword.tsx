import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedTouchable, ThemedText } from '@/components/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/theme/scaling.constant';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';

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
        <MaterialIcons
          name="exit-to-app"
          size={scaleFont(24)}
          color="#000"
          style={styles.icon}
        />
      </View>
    </ThemedTouchable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fdb813',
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
