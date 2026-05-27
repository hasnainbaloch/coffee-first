import { useState } from 'react';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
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
import type { Product, Roast } from '@/types';
import { GlassPill } from './glass-pill';
import { SIZES, SizeSelector, type SizeId } from './size-selector';
import { TemperatureToggle, type TempId } from './temperature-toggle';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

const ROAST_GRADIENT: Record<Roast, [string, string]> = {
  light: ['#F5EFE6', '#FFFCF7'],
  medium: ['#E8DFD2', '#FFFCF7'],
  'medium-dark': ['#C9A98A', '#F5EFE6'],
  dark: ['#8B5A3C', '#D7B49E'],
};

const ROAST_TEXT: Record<Roast, string> = {
  light: '#1F1B17',
  medium: '#1F1B17',
  'medium-dark': '#1F1B17',
  dark: '#FFFCF7',
};

const ROAST_MUTED: Record<Roast, string> = {
  light: 'rgba(31,27,23,0.35)',
  medium: 'rgba(31,27,23,0.35)',
  'medium-dark': 'rgba(31,27,23,0.35)',
  dark: 'rgba(255,252,247,0.5)',
};

interface ProductPageProps {
  product: Product;
  index: number;
  scrollY: SharedValue<number>;
  topInset: number;
}

export function ProductPage({ product, index, scrollY, topInset }: ProductPageProps) {
  const router = useRouter();
  const add = useCartStore((s) => s.add);
  const [size, setSize] = useState<SizeId>('M');
  const [temp, setTemp] = useState<TempId>('hot');
  const plusScale = useSharedValue(1);
  const plusStyle = useAnimatedStyle(() => ({ transform: [{ scale: plusScale.value }] }));

  const textColor = ROAST_TEXT[product.roast];
  const mutedColor = ROAST_MUTED[product.roast];
  const displayPrice = product.price + (SIZES.find((s) => s.id === size)?.priceDelta ?? 0);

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

  const controlsStyle = useAnimatedStyle(() => {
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
      <LinearGradient colors={ROAST_GRADIENT[product.roast]} style={StyleSheet.absoluteFill} />

      <Animated.View style={[styles.titleWrap, { top: topInset + 56 }, titleStyle]}>
        <YStack ai="center" px="$5">
          <Text
            fontSize={11}
            fontWeight="700"
            letterSpacing={2}
            tt="uppercase"
            color={textColor}
            opacity={0.6}
            mb="$2"
          >
            {product.roast.replace('-', ' ')} roast
          </Text>
          <Text
            fontSize={32}
            fontWeight="800"
            letterSpacing={-0.7}
            color={textColor}
            ta="center"
            numberOfLines={2}
          >
            {product.name}
          </Text>
          <Text fontSize="$3" color={textColor} opacity={0.55} mt="$2">
            {product.origin}
          </Text>
        </YStack>
      </Animated.View>

      <Animated.View style={[styles.imageWrap, imageStyle]}>
        <Pressable
          onPress={() => router.push(`/product/${product.id}`)}
          style={styles.imagePressable}
        >
          <Image
            source={product.image}
            style={styles.image}
            contentFit="cover"
            transition={250}
          />
        </Pressable>

        <Pressable
          onPressIn={() => {
            plusScale.value = withSpring(0.88, { damping: 14, stiffness: 320 });
          }}
          onPressOut={() => {
            plusScale.value = withSpring(1, { damping: 12, stiffness: 220 });
          }}
          onPress={() => add(product.id, 1)}
          hitSlop={8}
          style={styles.plusBtn}
        >
          <Animated.View style={plusStyle}>
            <GlassPill tone={product.roast === 'dark' ? 'light' : 'dark'} style={styles.plusGlass}>
              <Plus size={26} color={textColor} strokeWidth={2.4} />
            </GlassPill>
          </Animated.View>
        </Pressable>
      </Animated.View>

      <Animated.View style={[styles.controlsWrap, controlsStyle]}>
        <YStack ai="center" gap="$4" width="100%" px="$5">
          <Text fontSize={32} fontWeight="800" color={textColor}>
            ${displayPrice}
          </Text>
          <SizeSelector value={size} onChange={setSize} tint={textColor} mutedTint={mutedColor} />
          <TemperatureToggle
            value={temp}
            onChange={setTemp}
            tint={textColor}
            mutedTint={mutedColor}
          />
        </YStack>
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
    top: SCREEN_H * 0.24,
    left: 0,
    right: 0,
    height: SCREEN_H * 0.4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePressable: {
    width: SCREEN_H * 0.36,
    height: SCREEN_H * 0.36,
    borderRadius: SCREEN_H * 0.18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 16 },
    elevation: 12,
  },
  image: { width: '100%', height: '100%' },
  plusBtn: {
    position: 'absolute',
    top: SCREEN_H * 0.05,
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
  controlsWrap: {
    position: 'absolute',
    bottom: SCREEN_H * 0.1,
    left: 0,
    right: 0,
  },
});
