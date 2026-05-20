import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, StyleSheet } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { Text, YStack } from 'tamagui';

const { height: SCREEN_H } = Dimensions.get('window');

const SPLASH_IMAGE =
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80';

interface BrandSplashProps {
  index: number;
  scrollY: SharedValue<number>;
}

export function BrandSplash({ index, scrollY }: BrandSplashProps) {
  const imageStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * SCREEN_H, index * SCREEN_H, (index + 1) * SCREEN_H];
    return {
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            input,
            [-SCREEN_H * 0.15, 0, SCREEN_H * 0.25],
            Extrapolation.CLAMP,
          ),
        },
        {
          scale: interpolate(scrollY.value, input, [0.95, 1, 1.05], Extrapolation.CLAMP),
        },
      ],
    };
  });

  const textStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * SCREEN_H, index * SCREEN_H, (index + 1) * SCREEN_H];
    return {
      opacity: interpolate(scrollY.value, input, [0, 1, 0], Extrapolation.CLAMP),
      transform: [
        {
          translateY: interpolate(scrollY.value, input, [40, 0, -40], Extrapolation.CLAMP),
        },
      ],
    };
  });

  return (
    <YStack width="100%" height={SCREEN_H} ov="hidden">
      <LinearGradient
        colors={['#1F1B17', '#3E2723', '#1F1B17']}
        style={StyleSheet.absoluteFill}
      />
      <Animated.View style={[styles.imageWrap, imageStyle]}>
        <Image
          source={SPLASH_IMAGE}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={300}
        />
      </Animated.View>
      <LinearGradient
        colors={['rgba(31,27,23,0.2)', 'rgba(31,27,23,0.85)']}
        locations={[0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
      <Animated.View style={[styles.textWrap, textStyle]}>
        <YStack ai="center" gap="$2">
          <Text
            fontSize={64}
            fontWeight="900"
            color="#FFFCF7"
            letterSpacing={-2}
            style={{ fontVariant: ['small-caps'] }}
          >
            coffee.
          </Text>
          <Text fontSize="$5" color="#E8DFD2" ta="center" letterSpacing={1.2}>
            Hand-picked. Small-batch.{'\n'}Shipped within 48 hours of roasting.
          </Text>
        </YStack>
      </Animated.View>
    </YStack>
  );
}

const styles = StyleSheet.create({
  imageWrap: {
    ...StyleSheet.absoluteFillObject,
  },
  textWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: SCREEN_H * 0.18,
    alignItems: 'center',
  },
});
