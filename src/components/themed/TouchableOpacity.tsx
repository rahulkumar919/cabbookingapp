import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  StyleProp,
  ViewStyle,
} from 'react-native';

export interface ThemedTouchableProps extends TouchableOpacityProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

const ThemedTouchable: React.FC<ThemedTouchableProps> = ({
  children,
  style,
  ...props
}) => {
  return (
    <TouchableOpacity {...props} style={[style]}>
      {children}
    </TouchableOpacity>
  );
};

ThemedTouchable.displayName = 'ThemedTouchable';

export default ThemedTouchable;
