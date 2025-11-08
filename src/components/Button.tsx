
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import { EvilIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet } from 'react-native';
import ThemedTouchable from './themed/TouchableOpacity';
import ThemedText from './themed/ThemedText';

interface CustomButtonProps {
  title?: string;           // button text
  navigateTo: string;       // navigation target
  onPress?: () => void;     // optional custom handler
}

export default function CustomButton({
  title = 'Proceed',
  navigateTo,
  onPress,
}: CustomButtonProps) {
  const navigation = useNavigation<any>();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      navigation.navigate(navigateTo);
    }
  };

  return (
    <ThemedTouchable style={styles.button} onPress={handlePress}>
      <ThemedText style={styles.text}>{title}</ThemedText>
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
    marginTop: scaleHeight(20),
    width: '100%'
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
