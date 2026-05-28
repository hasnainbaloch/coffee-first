import { Alert, Dimensions, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { Minus, Plus, X } from 'lucide-react-native';
import { Text, XStack, YStack } from 'tamagui';
import { GlassPill } from '@/components/glass-pill';
import { useCartItems, type HydratedCartItem } from '@/hooks/use-cart-items';
import { useCartStore } from '@/store/cart';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const CARD_W = SCREEN_W * 0.64;
const SPACING = 18;
const ITEM_SIZE = CARD_W + SPACING;
const SIDE = (SCREEN_W - ITEM_SIZE) / 2;
const CARD_H = SCREEN_H * 0.46;

const INK = '#FFFFFF';
const MUTED = 'rgba(255,255,255,0.6)';

export default function CartScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { items, count, subtotal } = useCartItems();
  const scrollX = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler((e) => {
    scrollX.value = e.contentOffset.x / ITEM_SIZE;
  });

  if (items.length === 0) {
    return (
      <YStack flex={1} bg="#15120F" ai="center" jc="center">
        <Pressable
          onPress={() => router.back()}
          hitSlop={12}
          style={[styles.closeBtn, { top: insets.top + 12 }]}
        >
          <GlassPill tone="dark" style={styles.closeGlass}>
            <X size={22} color={INK} strokeWidth={2.4} />
          </GlassPill>
        </Pressable>
        <Text fontSize={24} fontWeight="700" color={INK}>
          Your cart is empty
        </Text>
        <Text fontSize="$4" color={MUTED} mt="$2" ta="center" px="$6">
          Find a roast you love and we&apos;ll handle the rest.
        </Text>
      </YStack>
    );
  }

  return (
    <YStack flex={1} bg="#000">
      {/* Crossfading blurred backdrops */}
      {items.map((item, i) => (
        <Backdrop key={item.id} item={item} index={i} scrollX={scrollX} />
      ))}
      <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
      <YStack style={[StyleSheet.absoluteFill, styles.scrim]} />

      {/* Header */}
      <XStack ai="center" jc="space-between" px="$4" pt={insets.top + 8} pb="$2">
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <GlassPill tone="dark" style={styles.closeGlass}>
            <X size={22} color={INK} strokeWidth={2.4} />
          </GlassPill>
        </Pressable>
        <Text fontSize="$5" fontWeight="700" color={INK}>
          Your Cart
        </Text>
        <YStack width={40} />
      </XStack>

      {/* Carousel */}
      <YStack flex={1} jc="center">
        <Animated.ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={ITEM_SIZE}
          decelerationRate="fast"
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentContainerStyle={{ paddingHorizontal: SIDE }}
        >
          {items.map((item, i) => (
            <CartCard key={item.id} item={item} index={i} scrollX={scrollX} />
          ))}
        </Animated.ScrollView>
      </YStack>

      {/* Total + checkout */}
      <YStack px="$5" pb={insets.bottom + 16} pt="$2" gap="$3">
        <XStack jc="space-between" ai="baseline">
          <Text fontSize="$4" color={MUTED}>
            Total · {count} item{count === 1 ? '' : 's'}
          </Text>
          <Text fontSize={28} fontWeight="800" color={INK}>
            ${subtotal}
          </Text>
        </XStack>
        <Pressable
          onPress={() => Alert.alert('Checkout', 'Mock checkout. Wire to the backend when it lands.')}
          style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}
        >
          <YStack ai="center" py="$4" br="$10" bg={INK}>
            <Text fontSize="$5" fontWeight="800" color="#15120F">
              Checkout
            </Text>
          </YStack>
        </Pressable>
      </YStack>
    </YStack>
  );
}

function Backdrop({
  item,
  index,
  scrollX,
}: {
  item: HydratedCartItem;
  index: number;
  scrollX: SharedValue<number>;
}) {
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollX.value,
      [index - 1, index, index + 1],
      [0, 1, 0],
      Extrapolation.CLAMP,
    ),
  }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, style]}>
      <Image
        source={item.image}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        blurRadius={30}
      />
    </Animated.View>
  );
}

function CartCard({
  item,
  index,
  scrollX,
}: {
  item: HydratedCartItem;
  index: number;
  scrollX: SharedValue<number>;
}) {
  const setQuantity = useCartStore((s) => s.setQuantity);
  const remove = useCartStore((s) => s.remove);

  const cardStyle = useAnimatedStyle(() => {
    const input = [index - 1, index, index + 1];
    return {
      transform: [
        { scale: interpolate(scrollX.value, input, [0.85, 1, 0.85], Extrapolation.CLAMP) },
        {
          translateY: interpolate(scrollX.value, input, [44, 0, 44], Extrapolation.CLAMP),
        },
      ],
      opacity: interpolate(scrollX.value, input, [0.5, 1, 0.5], Extrapolation.CLAMP),
    };
  });

  return (
    <YStack width={ITEM_SIZE} ai="center">
      <Animated.View style={[cardStyle, { width: CARD_W }]}>
        <YStack width={CARD_W} height={CARD_H} br="$9" ov="hidden" bg="rgba(255,255,255,0.08)">
          <Image
            source={item.image}
            style={styles.cardImage}
            contentFit="cover"
            transition={200}
          />
        </YStack>

        <YStack ai="center" mt="$4" px="$2">
          <Text fontSize={22} fontWeight="700" color={INK} ta="center" numberOfLines={1}>
            {item.name}
          </Text>
          <Text fontSize="$3" color={MUTED} mt="$1" tt="capitalize">
            {item.subtitle}
          </Text>
          <Text fontSize={26} fontWeight="800" color={INK} mt="$3">
            ${item.price * item.quantity}
          </Text>

          <XStack ai="center" gap="$5" mt="$4">
            <Pressable
              onPress={() =>
                item.quantity <= 1
                  ? remove(item.id)
                  : setQuantity(item.id, item.quantity - 1)
              }
              hitSlop={8}
            >
              <GlassPill tone="dark" style={styles.stepBtn}>
                <Minus size={18} color={INK} strokeWidth={2.4} />
              </GlassPill>
            </Pressable>
            <Text fontSize={20} fontWeight="700" color={INK} minWidth={24} textAlign="center">
              {item.quantity}
            </Text>
            <Pressable onPress={() => setQuantity(item.id, item.quantity + 1)} hitSlop={8}>
              <GlassPill tone="dark" style={styles.stepBtn}>
                <Plus size={18} color={INK} strokeWidth={2.4} />
              </GlassPill>
            </Pressable>
          </XStack>
        </YStack>
      </Animated.View>
    </YStack>
  );
}

const styles = StyleSheet.create({
  scrim: { backgroundColor: 'rgba(0,0,0,0.42)' },
  closeBtn: { position: 'absolute', left: 16 },
  closeGlass: { width: 40, height: 40, borderRadius: 20 },
  cardImage: { width: '100%', height: '100%' },
  stepBtn: { width: 44, height: 44, borderRadius: 22 },
});
