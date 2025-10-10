import React, { useEffect, useRef } from 'react';
import { Animated, View, Image, StyleSheet } from 'react-native';

type AnimatedSplashScreenProps = {
  onAnimationEnd: () => void;
};

export default function AnimatedSplashScreen({ onAnimationEnd }: AnimatedSplashScreenProps) {
  const scale = useRef(new Animated.Value(0.7)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scale, {
        toValue: 1.2,
        duration: 2000,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(onAnimationEnd, 500);
    });
  }, [onAnimationEnd]);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('@/assets/images/taxi-bazar-logo-1024.png')}
        style={[
          styles.logo,
          {
            transform: [{ scale }],
            opacity,
          },
        ]}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
