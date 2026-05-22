import { useMemo, useRef, useState } from 'react';
import { Dimensions, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { useQuery } from '@tanstack/react-query';
import { ShoppingBag } from 'lucide-react-native';
import { Text, XStack, YStack } from 'tamagui';
import { listFoodItems } from '@/api/food';
import { listProducts } from '@/api/products';
import { queryKeys } from '@/api/query-keys';
import { BrandSplash } from '@/components/brand-splash';
import { FoodCarousel } from '@/components/food-carousel';
import { ProductPage } from '@/components/product-page';
import { useCartStore } from '@/store/cart';
import type { FoodItem, Product } from '@/types';

const { height: SCREEN_H } = Dimensions.get('window');

type Page =
  | { kind: 'splash' }
  | { kind: 'coffee'; product: Product }
  | { kind: 'food'; foods: FoodItem[] };

export default function ShowcaseScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scrollY = useSharedValue(0);
  const listRef = useRef<Animated.FlatList<Page>>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const cartCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const products = useQuery({ queryKey: queryKeys.products.list(), queryFn: listProducts });
  const foods = useQuery({ queryKey: queryKeys.food.list(), queryFn: listFoodItems });

  const pages = useMemo<Page[]>(() => {
    const result: Page[] = [{ kind: 'splash' }];
    for (const p of products.data ?? []) result.push({ kind: 'coffee', product: p });
    if ((foods.data ?? []).length > 0) result.push({ kind: 'food', foods: foods.data ?? [] });
    return result;
  }, [products.data, foods.data]);

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const foodPageIndex = pages.findIndex((p) => p.kind === 'food');

  return (
    <YStack flex={1} bg="$background">
      <Animated.FlatList
        ref={listRef}
        data={pages}
        keyExtractor={(item, idx) =>
          item.kind === 'splash'
            ? 'splash'
            : item.kind === 'coffee'
              ? `c-${item.product.id}`
              : `food-${idx}`
        }
        renderItem={({ item, index }) => {
          if (item.kind === 'splash') return <BrandSplash index={index} scrollY={scrollY} />;
          if (item.kind === 'coffee')
            return (
              <ProductPage
                product={item.product}
                index={index}
                scrollY={scrollY}
                topInset={insets.top}
              />
            );
          return (
            <FoodCarousel
              foods={item.foods}
              topInset={insets.top}
              onBack={() =>
                listRef.current?.scrollToIndex({
                  index: Math.max(0, foodPageIndex - 1),
                  animated: true,
                })
              }
            />
          );
        }}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={SCREEN_H}
        snapToAlignment="start"
        decelerationRate="fast"
        onScroll={onScroll}
        onMomentumScrollEnd={(e) =>
          setCurrentIndex(Math.round(e.nativeEvent.contentOffset.y / SCREEN_H))
        }
        scrollEventThrottle={16}
        bounces={false}
        getItemLayout={(_, index) => ({
          length: SCREEN_H,
          offset: SCREEN_H * index,
          index,
        })}
      />

      <XStack
        position="absolute"
        top={insets.top + 8}
        left={0}
        right={0}
        px="$4"
        ai="center"
        jc="flex-end"
        pointerEvents="box-none"
      >
        <Pressable onPress={() => router.push('/cart')} hitSlop={12} style={styles.cartBtn}>
          <ShoppingBag size={22} color="#1F1B17" />
          {cartCount > 0 && (
            <YStack style={styles.cartBadge}>
              <Text fontSize={10} fontWeight="700" color="#FFFCF7">
                {cartCount}
              </Text>
            </YStack>
          )}
        </Pressable>
      </XStack>

      {foodPageIndex > 0 && currentIndex !== foodPageIndex && (
        <Pressable
          onPress={() =>
            listRef.current?.scrollToIndex({ index: foodPageIndex, animated: true })
          }
          hitSlop={12}
          style={[styles.menuBtn, { bottom: insets.bottom + 24 }]}
        >
          <Text fontSize="$4" fontWeight="700" color="#1F1B17">
            Menu →
          </Text>
        </Pressable>
      )}
    </YStack>
  );
}

const styles = StyleSheet.create({
  cartBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,252,247,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: '#3E2723',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuBtn: {
    position: 'absolute',
    right: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,252,247,0.85)',
  },
});
