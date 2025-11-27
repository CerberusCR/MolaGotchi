import { Image } from 'expo-image';
import { Animated } from 'react-native';
import { useRef, useEffect } from 'react';

export default function Mola() {
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(float, { toValue: -10, duration: 1500, useNativeDriver: true }),
        Animated.timing(float, { toValue: 10, duration: 1500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={{ transform: [{ translateY: float }] }}>
      <Image
        source={require('@/assets/sprites/TempMola.png')}
        style={{ width: 200, height: 200 }}
        contentFit="contain"
      />
    </Animated.View>
  );
}
