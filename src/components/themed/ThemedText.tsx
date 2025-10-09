import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import customColors from '../../shared/theme/style.constant';


// Extend TextProps to include all native Text component props
interface ThemedTextProps extends TextProps {
  children: React.ReactNode;
}

const ThemedText: React.FC<ThemedTextProps> = ({children, style, ...props}) => {
  // Default styles
  const defaultStyle: TextStyle = {
    fontFamily: 'DMSans-Regular',
    color: customColors.gray800,
  };

  return (
    <Text
      {...props}
      style={[defaultStyle, style]} // style prop overrides defaults
    >
      {children}
    </Text>
  );
};

// Optional: set display name for debugging
ThemedText.displayName = 'ThemedText';

export default ThemedText;
