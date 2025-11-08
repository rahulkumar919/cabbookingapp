import { EvilIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet } from 'react-native';

import {
  scaleFont,
  scaleHeight,
  scaleWidth,
} from '../../../../shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';
import ThemedText from '@/components/themed/ThemedText';
import ThemedTouchable from '@/components/themed/TouchableOpacity';

interface ProceedButtonProps {
  text?: string;
  navigateTo: string;
}

export default function ProceedButton({ text = 'Proceed', navigateTo }: ProceedButtonProps) {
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
    backgroundColor: customColors.main,
    borderRadius: scaleWidth(30),
    paddingVertical: scaleHeight(8),
    paddingHorizontal: scaleWidth(20), // add some horizontal padding
    marginTop: scaleHeight(30),
    alignSelf: 'flex-start', // ensures button does NOT stretch full width
  },
  text: {
    color: '#000000',
    fontSize: scaleFont(18),
    fontWeight: '400',
    marginRight: scaleWidth(8),
  },
  icon: {
    marginTop: scaleHeight(0), // aligned with text baseline
  },
});
