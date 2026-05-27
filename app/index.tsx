import { useEffect, useMemo, useRef } from 'react';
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
import { FoodPage } from '@/components/food-page';
import { GlassPill } from '@/components/glass-pill';
import { ProductPage } from '@/components/product-page';
import { useCartStore } from '@/store/cart';
import { useUIStore } from '@/store/ui';
import type { FoodItem, Product } from '@/types';

const { height: SCREEN_H } = Dimensions.get('window');

type Page =
  | { kind: 'splash' }
  | { kind: 'coffee'; product: Product }
  | { kind: 'food'; food: FoodItem };

export default function ShowcaseScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scrollY = useSharedValue(0);
  const listRef = useRef<Animated.FlatList<Page>>(null);

  const cartCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const pendingScrollTo = useUIStore((s) => s.pendingScrollTo);
  const setPendingScrollTo = useUIStore((s) => s.setPendingScrollTo);
  const products = useQuery({ queryKey: queryKeys.products.list(), queryFn: listProducts });
  const foods = useQuery({ queryKey: queryKeys.food.list(), queryFn: listFoodItems });

  const pages = useMemo<Page[]>(() => {
    const result: Page[] = [{ kind: 'splash' }];
    for (const p of products.data ?? []) result.push({ kind: 'coffee', product: p });
    for (const f of foods.data ?? []) result.push({ kind: 'food', food: f });
    return result;
  }, [products.data, foods.data]);

  const itemPageIndex = useMemo(() => {
    const map = new Map<string, number>();
    pages.forEach((p, i) => {
      if (p.kind === 'coffee') map.set(p.product.id, i);
      else if (p.kind === 'food') map.set(p.food.id, i);
    });
    return map;
  }, [pages]);

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  useEffect(() => {
    if (!pendingScrollTo) return;
    const idx = itemPageIndex.get(pendingScrollTo);
    if (idx === undefined) {
      setPendingScrollTo(null);
      return;
    }
    // Wait for the menu modal dismiss animation to complete before scrolling.
    const timer = setTimeout(() => {
      listRef.current?.scrollToIndex({ index: idx, animated: true });
      setPendingScrollTo(null);
    }, 350);
    return () => clearTimeout(timer);
  }, [pendingScrollTo, itemPageIndex, setPendingScrollTo]);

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
              : `f-${item.food.id}-${idx}`
        }
        renderItem={({ item, index }) => {
          if (item.kind === 'splash')
            return (
              <BrandSplash
                index={index}
                scrollY={scrollY}
                topInset={insets.top}
                bottomInset={insets.bottom}
              />
            );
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
            <FoodPage
              food={item.food}
              index={index}
              scrollY={scrollY}
              topInset={insets.top}
            />
          );
        }}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={SCREEN_H}
        snapToAlignment="start"
        decelerationRate="fast"
        onScroll={onScroll}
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
        <Pressable onPress={() => router.push('/cart')} hitSlop={12}>
          <GlassPill tone="light" style={styles.cartBtn}>
            <ShoppingBag size={22} color="#1F1B17" />
          </GlassPill>
          {cartCount > 0 && (
            <YStack style={styles.cartBadge}>
              <Text fontSize={10} fontWeight="700" color="#FFFCF7">
                {cartCount}
              </Text>
            </YStack>
          )}
        </Pressable>
      </XStack>

      <Pressable
        onPress={() => router.push('/menu')}
        hitSlop={12}
        style={[styles.menuBtnWrap, { bottom: insets.bottom + 24 }]}
      >
        <GlassPill tone="light" style={styles.menuBtn}>
          <Text fontSize="$4" fontWeight="700" color="#1F1B17">
            Menu →
          </Text>
        </GlassPill>
      </Pressable>
    </YStack>
  );
}

const styles = StyleSheet.create({
  cartBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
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
  menuBtnWrap: {
    position: 'absolute',
    right: 20,
  },
  menuBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
});
