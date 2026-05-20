import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

const { height: SCREEN_H } = Dimensions.get('window');

interface PageIndicatorProps {
  count: number;
  scrollY: SharedValue<number>;
  tint?: string;
}

export function PageIndicator({ count, scrollY, tint = '#1F1B17' }: PageIndicatorProps) {
  return (
    <View style={styles.wrap} pointerEvents="none">
      {Array.from({ length: count }).map((_, i) => (
        <Dot key={i} index={i} scrollY={scrollY} tint={tint} />
      ))}
    </View>
  );
}

function Dot({
  index,
  scrollY,
  tint,
}: {
  index: number;
  scrollY: SharedValue<number>;
  tint: string;
}) {
  const animStyle = useAnimatedStyle(() => {
    const input = [(index - 0.5) * SCREEN_H, index * SCREEN_H, (index + 0.5) * SCREEN_H];
    return {
      opacity: interpolate(scrollY.value, input, [0.25, 1, 0.25], Extrapolation.CLAMP),
      transform: [
        { scale: interpolate(scrollY.value, input, [0.8, 1.2, 0.8], Extrapolation.CLAMP) },
      ],
    };
  });

  return <Animated.View style={[styles.dot, { backgroundColor: tint }, animStyle]} />;
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    right: 16,
    top: '50%',
    transform: [{ translateY: -60 }],
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
