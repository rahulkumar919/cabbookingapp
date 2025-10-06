import customColors from '../../theme/style.constant';
import React from 'react';
import {
  TextInput,
  TextInputProps,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';


export interface ThemedInputProps extends TextInputProps {
  containerStyle?: StyleProp<ViewStyle>;
}

// Correct typing for forwardRef
const ThemedInput = React.forwardRef<React.ElementRef<typeof TextInput>, ThemedInputProps>(
  ({ style, ...props }, ref) => {
    return (
      <TextInput
        ref={ref}
        placeholderTextColor={customColors.gray400}
        style={[styles.input, style]}
        {...props}
      />
    );
  }
);

ThemedInput.displayName = 'ThemedInput';

export default ThemedInput;

const styles = StyleSheet.create({
  input: {
    fontFamily: 'DMSans-Regular',
    color: customColors.gray800,
  },
});
