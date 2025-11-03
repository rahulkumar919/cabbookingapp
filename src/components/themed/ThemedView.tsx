import React from 'react';
import { View, ViewProps, StyleProp, ViewStyle } from 'react-native';

export type ThemedViewProps = ViewProps & {
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
};

const ThemedView: React.FC<ThemedViewProps> = ({ style, backgroundColor, ...otherProps }) => {
  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
};

ThemedView.displayName = 'ThemedView';

export default ThemedView; // ← DEFAULT EXPORT