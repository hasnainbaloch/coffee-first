import { useCallback, useMemo, useState } from 'react';
import {
  Dimensions,
  Pressable,
  StyleSheet,
  type LayoutChangeEvent,
  type ViewToken,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { ChevronLeft, Play, Plus } from 'lucide-react-native';
import { Text, XStack, YStack } from 'tamagui';
import { listFoodItems } from '@/api/food';
import { listProducts } from '@/api/products';
import { queryKeys } from '@/api/query-keys';
import { GlassPill } from '@/components/glass-pill';
import { useCartStore } from '@/store/cart';
import { useUIStore } from '@/store/ui';

const { height: SCREEN_H } = Dimensions.get('window');

const PAGE = '#FFFCF7';
const INK = '#1F1B17';
const MUTED = 'rgba(31,27,23,0.55)';
const HAIRLINE = 'rgba(31,27,23,0.08)';
const STOCK_OK_BG = 'rgba(94,139,79,0.18)';
const STOCK_OK_FG = '#3F7338';
const STOCK_OUT_BG = 'rgba(192,57,43,0.14)';
const STOCK_OUT_FG = '#A8341F';
const ACCENT = '#D08C57';
const CARD_GAP = 12;
const CARD_HEIGHT = 96;
const ITEM_STRIDE = CARD_HEIGHT + CARD_GAP;
const HERO_HEIGHT = SCREEN_H * 0.42;

const VIEW_CONFIG = { itemVisiblePercentThreshold: 55 };

interface UnifiedItem {
  id: string;
  kind: 'coffee' | 'food';
  name: string;
  image: string;
  price: number;
  description: string;
  subtitle: string;
  inStock: boolean;
}

const AnimatedImage = Animated.createAnimatedComponent(Image);

export default function MenuScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const setPendingScrollTo = useUIStore((s) => s.setPendingScrollTo);
  const addToCart = useCartStore((s) => s.add);
  const scrollY = useSharedValue(0);
  const [listHeight, setListHeight] = useState(SCREEN_H * 0.55);

  const coffees = useQuery({ queryKey: queryKeys.products.list(), queryFn: listProducts });
  const foods = useQuery({ queryKey: queryKeys.food.list(), queryFn: listFoodItems });

  const items = useMemo<UnifiedItem[]>(() => {
    const out: UnifiedItem[] = [];
    for (const c of coffees.data ?? []) {
      out.push({
        id: c.id,
        kind: 'coffee',
        name: c.name,
        image: c.image,
        price: c.price,
        description: c.description,
        subtitle: `${c.roast.replace('-', ' ')} · ${c.weightG}g`,
        inStock: c.inStock,
      });
    }
    for (const f of foods.data ?? []) {
      out.push({
        id: f.id,
        kind: 'food',
        name: f.name,
        image: f.image,
        price: f.price,
        description: f.description,
        subtitle: `${f.weightG}g · ${f.kcal}kcal`,
        inStock: f.inStock,
      });
    }
    return out;
  }, [coffees.data, foods.data]);

  const [activeIdx, setActiveIdx] = useState(0);
  const active = items[activeIdx];

  const onViewable = useCallback(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length === 0) return;
    const center = viewableItems[Math.floor(viewableItems.length / 2)];
    if (center?.index != null) setActiveIdx(center.index);
  }, []);

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const onListLayout = useCallback((e: LayoutChangeEvent) => {
    setListHeight(e.nativeEvent.layout.height);
  }, []);

  const handleCardPress = useCallback(
    (item: UnifiedItem) => {
      if (item.kind === 'coffee') {
        router.push(`/product/${item.id}`);
      } else {
        setPendingScrollTo(item.id);
        router.back();
      }
    },
    [router, setPendingScrollTo],
  );

  return (
    <YStack flex={1} bg={PAGE}>
      {/* Full-bleed hero */}
      <YStack height={HERO_HEIGHT} ov="hidden">
        {active && (
          <Image
            source={active.image}
            style={styles.heroImage}
            contentFit="cover"
            transition={420}
          />
        )}
        <LinearGradient
          colors={['rgba(15,13,10,0.4)', 'rgba(15,13,10,0)', 'rgba(255,252,247,0.95)']}
          locations={[0, 0.4, 1]}
          style={StyleSheet.absoluteFill}
        />

        <YStack position="absolute" top={insets.top + 8} left={20}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <GlassPill tone="light" style={styles.iconBtn}>
              <ChevronLeft size={22} color={INK} strokeWidth={2.4} />
            </GlassPill>
          </Pressable>
        </YStack>

        <YStack position="absolute" bottom={64} right={24}>
          <GlassPill tone="dark" style={styles.playBtn}>
            <Play size={20} color="#FFFCF7" fill="#FFFCF7" strokeWidth={0} />
          </GlassPill>
        </YStack>

        {/* Active item label over the bottom of the hero */}
        <YStack position="absolute" bottom={16} left={24} right={24}>
          <Text
            fontSize={11}
            fontWeight="700"
            letterSpacing={2}
            tt="uppercase"
            color={INK}
            opacity={0.6}
          >
            {active?.kind === 'coffee' ? 'Coffee' : 'Food'} · {active?.subtitle ?? ''}
          </Text>
          <Text
            fontFamily="serif"
            fontSize={26}
            fontWeight="700"
            color={INK}
            letterSpacing={-0.3}
            mt={2}
            numberOfLines={1}
          >
            {active?.name ?? 'Menu'}
          </Text>
        </YStack>
      </YStack>

      {/* Scrollable card list */}
      <YStack flex={1} onLayout={onListLayout}>
        <Animated.FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Card
              item={item}
              index={index}
              scrollY={scrollY}
              listHeight={listHeight}
              onPress={() => handleCardPress(item)}
              onAdd={() => addToCart(item.id, 1)}
            />
          )}
          ItemSeparatorComponent={() => <YStack height={CARD_GAP} />}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 16,
            paddingBottom: insets.bottom + 32,
          }}
          showsVerticalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
          onViewableItemsChanged={onViewable}
          viewabilityConfig={VIEW_CONFIG}
          snapToInterval={ITEM_STRIDE}
          decelerationRate="normal"
          snapToAlignment="center"
        />
      </YStack>
    </YStack>
  );
}

interface CardProps {
  item: UnifiedItem;
  index: number;
  scrollY: SharedValue<number>;
  listHeight: number;
  onPress: () => void;
  onAdd: () => void;
}

function Card({ item, index, scrollY, listHeight, onPress, onAdd }: CardProps) {
  const animStyle = useAnimatedStyle(() => {
    const itemCenter = index * ITEM_STRIDE + ITEM_STRIDE / 2;
    const viewportCenter = scrollY.value + listHeight / 2;
    const distance = Math.abs(itemCenter - viewportCenter);

    return {
      opacity: interpolate(
        distance,
        [0, ITEM_STRIDE * 1.5, ITEM_STRIDE * 3.5],
        [1, 0.65, 0.25],
        Extrapolation.CLAMP,
      ),
      transform: [
        {
          scale: interpolate(
            distance,
            [0, ITEM_STRIDE * 1.5],
            [1, 0.92],
            Extrapolation.CLAMP,
          ),
        },
        {
          translateX: interpolate(
            distance,
            [0, ITEM_STRIDE * 1.5],
            [0, -8],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  const thumbStyle = useAnimatedStyle(() => {
    const itemCenter = index * ITEM_STRIDE + ITEM_STRIDE / 2;
    const viewportCenter = scrollY.value + listHeight / 2;
    const distance = Math.abs(itemCenter - viewportCenter);
    return {
      transform: [
        {
          scale: interpolate(
            distance,
            [0, ITEM_STRIDE * 1.5],
            [1.05, 1],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  return (
    <Animated.View style={animStyle}>
      <Pressable onPress={onPress}>
        <XStack
          height={CARD_HEIGHT}
          bg="#FFFFFF"
          br="$6"
          p="$2"
          ai="center"
          gap="$3"
          borderWidth={StyleSheet.hairlineWidth}
          borderColor={HAIRLINE}
          style={styles.card}
        >
          <Animated.View style={[styles.thumbWrap, thumbStyle]}>
            <AnimatedImage
              source={item.image}
              style={styles.thumb}
              contentFit="cover"
              transition={150}
            />
          </Animated.View>

          <YStack flex={1} py="$1">
            <XStack ai="flex-start" jc="space-between" gap="$2">
              <Text fontSize="$4" fontWeight="700" color={INK} numberOfLines={1} flex={1}>
                {item.name}
              </Text>
              <YStack
                px="$2"
                py="$1"
                br="$10"
                bg={item.inStock ? STOCK_OK_BG : STOCK_OUT_BG}
              >
                <Text
                  fontSize={10}
                  fontWeight="700"
                  color={item.inStock ? STOCK_OK_FG : STOCK_OUT_FG}
                  letterSpacing={0.4}
                >
                  {item.inStock ? 'In Stock' : 'Sold Out'}
                </Text>
              </YStack>
            </XStack>

            <Text fontSize="$2" color={MUTED} mt={2} numberOfLines={1}>
              {item.subtitle}
            </Text>

            <XStack ai="center" jc="space-between" mt={4}>
              <Text fontSize="$4" fontWeight="800" color={ACCENT}>
                ${item.price.toFixed(2)}
              </Text>
              <Pressable
                onPress={onAdd}
                hitSlop={6}
                disabled={!item.inStock}
                style={[styles.cartBtn, { opacity: item.inStock ? 1 : 0.4 }]}
              >
                <Plus size={16} color="#FFFCF7" strokeWidth={2.6} />
              </Pressable>
            </XStack>
          </YStack>
        </XStack>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  heroImage: { width: '100%', height: '100%' },
  iconBtn: { width: 40, height: 40, borderRadius: 20 },
  playBtn: { width: 56, height: 56, borderRadius: 28 },
  card: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  thumbWrap: {
    width: 76,
    height: 76,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#F1E8DC',
  },
  thumb: { width: '100%', height: '100%' },
  cartBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
