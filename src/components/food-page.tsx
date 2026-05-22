import { Image } from 'expo-image';
import { Dimensions, Pressable, StyleSheet } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedProps,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { Plus } from 'lucide-react-native';
import { Text, YStack } from 'tamagui';
import { useCartStore } from '@/store/cart';
import type { FoodItem } from '@/types';

const AnimatedImage = Animated.createAnimatedComponent(Image);

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

const INK = '#1F1B17';
const FADED = 'rgba(31,27,23,0.22)';
const SUBTLE = 'rgba(31,27,23,0.45)';

interface FoodPageProps {
  food: FoodItem;
  index: number;
  scrollX: SharedValue<number>;
  topInset: number;
}

export function FoodPage({ food, index, scrollX, topInset }: FoodPageProps) {
  const add = useCartStore((s) => s.add);

  const imageStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * SCREEN_W, index * SCREEN_W, (index + 1) * SCREEN_W];
    return {
      transform: [
        {
          translateX: interpolate(
            scrollX.value,
            input,
            [SCREEN_W * 0.4, 0, -SCREEN_W * 0.4],
            Extrapolation.CLAMP,
          ),
        },
        {
          scale: interpolate(scrollX.value, input, [0.75, 1, 0.75], Extrapolation.CLAMP),
        },
      ],
      opacity: interpolate(scrollX.value, input, [0.55, 1, 0.55], Extrapolation.CLAMP),
    };
  });

  const blurProps = useAnimatedProps(() => {
    const input = [(index - 1) * SCREEN_W, index * SCREEN_W, (index + 1) * SCREEN_W];
    return {
      blurRadius: interpolate(scrollX.value, input, [14, 0, 14], Extrapolation.CLAMP),
    };
  });

  const titleStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * SCREEN_W, index * SCREEN_W, (index + 1) * SCREEN_W];
    return {
      opacity: interpolate(scrollX.value, input, [0, 1, 0], Extrapolation.CLAMP),
      transform: [
        {
          translateX: interpolate(
            scrollX.value,
            input,
            [SCREEN_W * 0.5, 0, -SCREEN_W * 0.5],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  const metaStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * SCREEN_W, index * SCREEN_W, (index + 1) * SCREEN_W];
    return {
      opacity: interpolate(scrollX.value, input, [0, 1, 0], Extrapolation.CLAMP),
    };
  });

  return (
    <YStack width={SCREEN_W} height={SCREEN_H} ov="hidden">
      <Animated.View style={[styles.titleWrap, { top: topInset + 180 }, titleStyle]}>
        <YStack ai="flex-end" px="$5">
          <Text
            fontSize={26}
            fontWeight="800"
            letterSpacing={-0.5}
            color={INK}
            ta="right"
            numberOfLines={2}
            maxWidth={SCREEN_W * 0.55}
          >
            {food.name}
          </Text>
          <Text fontSize={28} fontWeight="700" color={SUBTLE} mt="$3">
            ${food.price.toFixed(2)}
          </Text>
        </YStack>
      </Animated.View>

      <Animated.View style={[styles.imageWrap, imageStyle]}>
        <AnimatedImage
          source={food.image}
          style={styles.image}
          contentFit="contain"
          transition={250}
          animatedProps={blurProps}
        />
      </Animated.View>

      <Pressable
        onPress={() => add(food.id, 1)}
        hitSlop={8}
        style={[styles.plusBtn, { bottom: SCREEN_H * 0.35 }]}
      >
        <Plus size={20} color={INK} strokeWidth={2.2} />
      </Pressable>

      <Animated.View style={[styles.metaWrap, metaStyle]}>
        <Text fontSize={26} fontWeight="800" color={FADED} letterSpacing={-0.4}>
          {food.weightG}g / {food.kcal}kcal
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
    bottom: SCREEN_H * 0.08,
    left: 0,
    right: 0,
    height: SCREEN_H * 0.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { width: SCREEN_W * 0.85, height: '100%' },
  plusBtn: {
    position: 'absolute',
    left: SCREEN_W * 0.1,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFCF7',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
    zIndex: 5,
  },
  metaWrap: {
    position: 'absolute',
    right: 20,
    bottom: 28,
  },
});
