
import ThemedText from '@/components/themed/ThemedText';
import ThemedTouchable from '@/components/themed/TouchableOpacity';
import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import { EvilIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet } from 'react-native';

interface StartButtonProps {
  text?: string;
  navigateTo: string;
}

export default function LoginButton({
  text = 'Proceed to Login',
  navigateTo,
}: StartButtonProps) {
  const navigation = useNavigation<any>();

  const handlePress = () => {
    navigation.navigate(navigateTo);
  };

  return (
    <ThemedTouchable style={styles.button} onPress={handlePress}>
      <ThemedText style={styles.text}>{text}</ThemedText>
      <EvilIcons
        name="arrow-right"
        size={scaleFont(30)}
        color="#000000"
        style={styles.icon}
      />
    </ThemedTouchable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: customColors.main,
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(15),
    alignSelf: 'center',
    marginTop: scaleHeight(30),
    // width: '100%',
  },
  text: {
    color: '#000000',
    fontSize: scaleFont(18),
    fontWeight: '400',
    marginRight: scaleWidth(8),
  },
  icon: {
    marginTop: scaleHeight(2),
  },
});

