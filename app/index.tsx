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
import { listProducts } from '@/api/products';
import { queryKeys } from '@/api/query-keys';
import { BrandSplash } from '@/components/brand-splash';
import { MenuSheet } from '@/components/menu-sheet';
import { PageIndicator } from '@/components/page-indicator';
import { ProductPage } from '@/components/product-page';
import { useCartStore } from '@/store/cart';
import type { Product } from '@/types';

const { height: SCREEN_H } = Dimensions.get('window');

type PageItem = { kind: 'splash' } | { kind: 'product'; product: Product };

export default function ShowcaseScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scrollY = useSharedValue(0);
  const listRef = useRef<Animated.FlatList<PageItem>>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const { data: products } = useQuery({
    queryKey: queryKeys.products.list(),
    queryFn: listProducts,
  });

  const pages = useMemo<PageItem[]>(
    () => [{ kind: 'splash' }, ...(products ?? []).map((p) => ({ kind: 'product' as const, product: p }))],
    [products],
  );

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  return (
    <YStack flex={1} bg="$background">
      <Animated.FlatList
        ref={listRef}
        data={pages}
        keyExtractor={(item, idx) => (item.kind === 'splash' ? 'splash' : item.product.id) + idx}
        renderItem={({ item, index }) =>
          item.kind === 'splash' ? (
            <BrandSplash index={index} scrollY={scrollY} />
          ) : (
            <ProductPage product={item.product} index={index} scrollY={scrollY} />
          )
        }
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

      <PageIndicator count={pages.length} scrollY={scrollY} />

      <Pressable
        onPress={() => setMenuOpen(true)}
        hitSlop={12}
        style={[styles.menuBtn, { bottom: insets.bottom + 24 }]}
      >
        <Text fontSize="$4" fontWeight="700" color="#1F1B17">
          Menu →
        </Text>
      </Pressable>

      <MenuSheet
        open={menuOpen}
        onOpenChange={setMenuOpen}
        onSelect={(product) => router.push(`/product/${product.id}`)}
      />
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
