import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState, useRef } from 'react';
import { View, Animated, StyleSheet, Easing } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from '@/navigation/AppNavigator';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [showAnimatedSplash, setShowAnimatedSplash] = useState(true);

  const scale = useRef(new Animated.Value(0.8)).current; // Start slightly smaller
  const opacity = useRef(new Animated.Value(0)).current; // Start fully transparent

  useEffect(() => {
    // Start animation as soon as app loads
    Animated.sequence([
      // Fade in and zoom out slowly
      Animated.parallel([
        Animated.timing(scale, {
          toValue: 1.3, // Zoom out to slightly larger
          duration: 4500, // 4.5 seconds for smooth outward zoom
          easing: Easing.out(Easing.quad), // Smooth quadratic easing
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1, // Fade in fully
          duration: 1500, // Fade in over 1.5 seconds
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
      // Brief hold, then fade out
      Animated.timing(opacity, {
        toValue: 0, // Fade out
        duration: 1000, // Fade out over 1 second
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(async () => {
      // When animation ends, hide splash
      await SplashScreen.hideAsync();
      setShowAnimatedSplash(false);
    });
  }, []);

  if (showAnimatedSplash) {
    return (
      <View style={styles.splashContainer}>
        <Animated.Image
          source={require('@/assets/images/logo-bazar.png')}
          style={[
            styles.logo,
            {
              opacity,
              transform: [{ scale }],
            },
          ]}
          resizeMode="contain"
        />
      </View>
    );
  }

  // Once splash completes
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppNavigator />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
  },
});