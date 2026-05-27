import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, Pressable, StyleSheet } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Plus } from 'lucide-react-native';
import { Text, YStack } from 'tamagui';
import { useCartStore } from '@/store/cart';
import type { FoodItem } from '@/types';
import { GlassPill } from './glass-pill';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

const INK = '#1F1B17';

interface FoodPageProps {
  food: FoodItem;
  index: number;
  scrollY: SharedValue<number>;
  topInset: number;
}

export function FoodPage({ food, index, scrollY, topInset }: FoodPageProps) {
  const add = useCartStore((s) => s.add);
  const plusScale = useSharedValue(1);
  const plusStyle = useAnimatedStyle(() => ({ transform: [{ scale: plusScale.value }] }));

  const imageStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * SCREEN_H, index * SCREEN_H, (index + 1) * SCREEN_H];
    return {
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            input,
            [-SCREEN_H * 0.25, 0, SCREEN_H * 0.25],
            Extrapolation.CLAMP,
          ),
        },
        {
          scale: interpolate(scrollY.value, input, [0.7, 1, 0.7], Extrapolation.CLAMP),
        },
      ],
      opacity: interpolate(scrollY.value, input, [0.45, 1, 0.45], Extrapolation.CLAMP),
    };
  });

  const titleStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * SCREEN_H, index * SCREEN_H, (index + 1) * SCREEN_H];
    return {
      opacity: interpolate(scrollY.value, input, [0, 1, 0], Extrapolation.CLAMP),
      transform: [
        {
          translateY: interpolate(scrollY.value, input, [60, 0, -60], Extrapolation.CLAMP),
        },
      ],
    };
  });

  const priceStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * SCREEN_H, index * SCREEN_H, (index + 1) * SCREEN_H];
    return {
      opacity: interpolate(scrollY.value, input, [0, 1, 0], Extrapolation.CLAMP),
      transform: [
        {
          translateY: interpolate(scrollY.value, input, [80, 0, -80], Extrapolation.CLAMP),
        },
      ],
    };
  });

  return (
    <YStack width={SCREEN_W} height={SCREEN_H} ov="hidden">
      <LinearGradient
        colors={[food.bgTop, food.bgBottom]}
        locations={[0, 1]}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View style={[styles.titleWrap, { top: topInset + 60 }, titleStyle]}>
        <YStack ai="center" px="$5">
          <Text
            fontSize={11}
            fontWeight="700"
            letterSpacing={2}
            tt="uppercase"
            color={INK}
            opacity={0.6}
            mb="$2"
          >
            menu
          </Text>
          <Text
            fontSize={32}
            fontWeight="800"
            letterSpacing={-0.7}
            color={INK}
            ta="center"
            numberOfLines={2}
          >
            {food.name}
          </Text>
          <Text fontSize="$3" color={INK} opacity={0.55} mt="$2">
            {food.weightG}g · {food.kcal}kcal
          </Text>
        </YStack>
      </Animated.View>

      <Animated.View style={[styles.imageWrap, imageStyle]}>
        <Image source={food.image} style={styles.image} contentFit="contain" transition={250} />

        <Pressable
          onPressIn={() => {
            plusScale.value = withSpring(0.88, { damping: 14, stiffness: 320 });
          }}
          onPressOut={() => {
            plusScale.value = withSpring(1, { damping: 12, stiffness: 220 });
          }}
          onPress={() => add(food.id, 1)}
          hitSlop={8}
          style={styles.plusBtn}
        >
          <Animated.View style={plusStyle}>
            <GlassPill tone="light" style={styles.plusGlass}>
              <Plus size={26} color={INK} strokeWidth={2.2} />
            </GlassPill>
          </Animated.View>
        </Pressable>
      </Animated.View>

      <Animated.View style={[styles.priceWrap, priceStyle]}>
        <Text fontSize={32} fontWeight="800" color={INK}>
          ${food.price.toFixed(2)}
        </Text>
      </Animated.View>
    </YStack>
  );
}

const styles = StyleSheet.create({
  titleWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  imageWrap: {
    position: 'absolute',
    top: SCREEN_H * 0.26,
    left: 0,
    right: 0,
    height: SCREEN_H * 0.4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { width: SCREEN_W * 0.7, height: '100%' },
  plusBtn: {
    position: 'absolute',
    bottom: SCREEN_H * 0.04,
    right: SCREEN_W * 0.14,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  plusGlass: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  priceWrap: {
    position: 'absolute',
    bottom: SCREEN_H * 0.12,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
});
