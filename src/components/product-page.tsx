import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Dimensions, Pressable, StyleSheet } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { Button, Text, YStack } from 'tamagui';
import { useCartStore } from '@/store/cart';
import type { Product, Roast } from '@/types';

const { height: SCREEN_H } = Dimensions.get('window');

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

interface ProductPageProps {
  product: Product;
  index: number;
  scrollY: SharedValue<number>;
}

export function ProductPage({ product, index, scrollY }: ProductPageProps) {
  const router = useRouter();
  const add = useCartStore((s) => s.add);
  const textColor = ROAST_TEXT[product.roast];
  const isDarkBg = product.roast === 'dark';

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
      opacity: interpolate(scrollY.value, input, [0.4, 1, 0.4], Extrapolation.CLAMP),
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

  const ctaStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * SCREEN_H, index * SCREEN_H, (index + 1) * SCREEN_H];
    return {
      opacity: interpolate(scrollY.value, input, [0, 1, 0], Extrapolation.CLAMP),
      transform: [
        {
          translateY: interpolate(scrollY.value, input, [100, 0, -100], Extrapolation.CLAMP),
        },
      ],
    };
  });

  return (
    <YStack width="100%" height={SCREEN_H} ov="hidden">
      <LinearGradient colors={ROAST_GRADIENT[product.roast]} style={StyleSheet.absoluteFill} />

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
      </Animated.View>

      <Animated.View style={[styles.titleWrap, titleStyle]}>
        <YStack ai="center" px="$5" gap="$2">
          <Text
            fontSize={11}
            fontWeight="700"
            letterSpacing={2}
            tt="uppercase"
            color={textColor}
            opacity={0.6}
          >
            {product.roast.replace('-', ' ')} roast
          </Text>
          <Text
            fontSize={36}
            fontWeight="800"
            letterSpacing={-0.8}
            color={textColor}
            ta="center"
            numberOfLines={2}
          >
            {product.name}
          </Text>
          <Text fontSize="$4" color={textColor} opacity={0.7} ta="center">
            {product.origin}
          </Text>
        </YStack>
      </Animated.View>

      <Animated.View style={[styles.ctaWrap, ctaStyle]}>
        <YStack ai="center" gap="$3" width="100%" px="$5">
          <Text fontSize={28} fontWeight="800" color={textColor}>
            ${product.price}
          </Text>
          <Button
            size="$5"
            width="100%"
            maxWidth={320}
            br="$10"
            bg={isDarkBg ? '#FFFCF7' : '#1F1B17'}
            pressStyle={{ opacity: 0.85, scale: 0.98 }}
            borderWidth={0}
            disabled={!product.inStock}
            opacity={product.inStock ? 1 : 0.5}
            onPress={() => add(product.id, 1)}
          >
            <Text col={isDarkBg ? '#1F1B17' : '#FFFCF7'} fontWeight="700" fontSize="$5">
              {product.inStock ? 'Add to cart' : 'Sold out'}
            </Text>
          </Button>
        </YStack>
      </Animated.View>
    </YStack>
  );
}

const styles = StyleSheet.create({
  imageWrap: {
    position: 'absolute',
    top: SCREEN_H * 0.14,
    left: 0,
    right: 0,
    height: SCREEN_H * 0.45,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePressable: {
    width: SCREEN_H * 0.42,
    height: SCREEN_H * 0.42,
    borderRadius: SCREEN_H * 0.21,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 16 },
    elevation: 12,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  titleWrap: {
    position: 'absolute',
    top: SCREEN_H * 0.6,
    left: 0,
    right: 0,
  },
  ctaWrap: {
    position: 'absolute',
    bottom: SCREEN_H * 0.14,
    left: 0,
    right: 0,
  },
});
