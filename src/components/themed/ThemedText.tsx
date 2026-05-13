import React from 'react';
import { Text, TextProps, TextStyle, Platform } from 'react-native';
import customColors from '../../shared/theme/style.constant';

export interface ThemedTextProps extends TextProps {
  children: React.ReactNode;
}

const ThemedText: React.FC<ThemedTextProps> = ({ children, style, ...props }) => {
  const defaultStyle: TextStyle = {
    fontFamily: Platform.select({
      ios: 'System',
      android: 'Roboto',
      web: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      default: undefined,
    }),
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