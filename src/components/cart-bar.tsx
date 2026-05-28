import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { Text, XStack, YStack } from 'tamagui';
import { useCartItems } from '@/hooks/use-cart-items';

const BAR = '#1C1815';
const BADGE = '#DCE06A';
const ON_DARK = '#FFFFFF';
const MUTED = 'rgba(255,255,255,0.55)';

const MAX_THUMBS = 4;

export function CartBar() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { items, count } = useCartItems();

  const thumbs = items.slice(0, MAX_THUMBS);

  return (
    <Animated.View
      entering={SlideInDown.springify().damping(20).stiffness(170)}
      exiting={SlideOutDown.duration(220)}
      style={styles.wrap}
    >
      <Pressable onPress={() => router.push('/cart')}>
        {/* Raised "bump" with overlapping thumbnails — pokes above the bar, right side */}
        <XStack style={styles.bump}>
          {thumbs.map((item, i) => (
            <YStack
              key={item.id}
              style={[styles.thumb, { marginLeft: i === 0 ? 0 : -18, zIndex: MAX_THUMBS - i }]}
            >
              <Image source={item.image} style={styles.thumbImg} contentFit="cover" />
            </YStack>
          ))}
        </XStack>

        {/* Main black bar */}
        <YStack style={[styles.bar, { paddingBottom: insets.bottom + 14 }]}>
          <XStack ai="center" gap="$3">
            <YStack style={styles.badge}>
              <Text fontSize={14} fontWeight="800" color={BAR}>
                {count}
              </Text>
            </YStack>
            <YStack>
              <Text fontSize={18} fontWeight="700" color={ON_DARK}>
                Cart
              </Text>
              <Text fontSize="$2" color={MUTED} mt={1}>
                {items.length} Item{items.length === 1 ? '' : 's'}
              </Text>
            </YStack>
          </XStack>

          {/* Custom home-indicator line */}
          <YStack style={styles.homeLine} pointerEvents="none" />
        </YStack>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  bump: {
    position: 'absolute',
    right: 28,
    top: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BAR,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 28,
    borderTopLeftRadius: 44,
    borderTopRightRadius: 44,
    zIndex: 2,
  },
  bar: {
    marginTop: 32,
    backgroundColor: BAR,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 26,
    paddingTop: 18,
  },
  badge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: BADGE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumb: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  thumbImg: { width: '100%', height: '100%' },
  homeLine: {
    alignSelf: 'center',
    width: '34%',
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.92)',
    marginTop: 14,
  },
});
