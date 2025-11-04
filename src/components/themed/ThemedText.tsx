import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import customColors from '../../shared/theme/style.constant';

export interface ThemedTextProps extends TextProps {
  children: React.ReactNode;
}

const ThemedText: React.FC<ThemedTextProps> = ({ children, style, ...props }) => {
  const defaultStyle: TextStyle = {
    fontFamily: 'DMSans-Regular',
    color: customColors.gray800,
  };

  return (
    <Text {...props} style={[defaultStyle, style]}>
      {children}
    </Text>
  );
};

ThemedText.displayName = 'ThemedText';

export default ThemedText; // ← DEFAULT EXPORT