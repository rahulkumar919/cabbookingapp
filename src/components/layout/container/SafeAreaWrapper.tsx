import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {  StyleSheet } from 'react-native';

interface SafeAreaWrapperProps {
  children: React.ReactNode;
  style?: object;
}

const SafeAreaWrapper = ({ children, style }: SafeAreaWrapperProps) => {
  return (
    <SafeAreaView style={[styles.safeArea, style]}>
     {children}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    // backgroundColor: '#fff', // optional: set a default background
  },
  innerContainer: {
    flex: 1,
  },
});

export default SafeAreaWrapper;
