import { useState } from 'react';
import { Alert, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Heart,
  Minus,
  Plus,
  Share2,
  ShoppingBag,
  Star,
} from 'lucide-react-native';
import { ScrollView, Text, XStack, YStack } from 'tamagui';
import { getProduct } from '@/api/products';
import { queryKeys } from '@/api/query-keys';
import { useCartStore } from '@/store/cart';

const BG = '#15120F';
const CARD = '#1F1B17';
const INK = '#FFFCF7';
const MUTED = 'rgba(255,252,247,0.55)';
const FAINT = 'rgba(255,252,247,0.35)';
const ACCENT = '#D08C57';
const HAIRLINE = 'rgba(255,252,247,0.1)';

type SizeId = 'S' | 'M' | 'L';

const SIZES: { id: SizeId; label: string; priceDelta: number; iconSize: number }[] = [
  { id: 'S', label: 'Small', priceDelta: -0.5, iconSize: 44 },
  { id: 'M', label: 'Medium', priceDelta: 0, iconSize: 54 },
  { id: 'L', label: 'Large', priceDelta: 1, iconSize: 64 },
];

const DESC_TRUNCATE = 110;

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const add = useCartStore((s) => s.add);
  const [size, setSize] = useState<SizeId>('L');
  const [qty, setQty] = useState(1);
  const [favorite, setFavorite] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const { data: product, isLoading } = useQuery({
    queryKey: queryKeys.products.detail(id),
    queryFn: () => getProduct(id),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <YStack flex={1} bg={BG} ai="center" jc="center">
        <Text color={MUTED}>Loading…</Text>
      </YStack>
    );
  }

  if (!product) {
    return (
      <YStack flex={1} bg={BG} ai="center" jc="center">
        <Text fontSize="$8" fontWeight="700" color={INK}>
          Not found
        </Text>
      </YStack>
    );
  }

  const displayPrice = product.price + (SIZES.find((s) => s.id === size)?.priceDelta ?? 0);
  const rating = product.rating ?? 4.5;
  const reviews = product.reviews ?? 0;
  const needsTruncation = product.description.length > DESC_TRUNCATE && !expanded;
  const visibleDescription = needsTruncation
    ? product.description.slice(0, DESC_TRUNCATE).trimEnd()
    : product.description;

  return (
    <YStack flex={1} bg={BG}>
      <YStack height="46%" position="relative">
        <Image source={product.image} style={styles.hero} contentFit="cover" transition={200} />
        <LinearGradient
          colors={['rgba(0,0,0,0.15)', 'rgba(21,18,15,0.0)', 'rgba(21,18,15,1.0)']}
          locations={[0, 0.6, 1]}
          style={StyleSheet.absoluteFill}
        />

        <Pressable
          onPress={() => router.back()}
          hitSlop={8}
          style={[styles.frostBtn, { top: insets.top + 8, left: 16 }]}
        >
          <ChevronLeft size={20} color={INK} strokeWidth={2.4} />
        </Pressable>

        <Pressable
          onPress={() =>
            Alert.alert('Share', `Sharing ${product.name}. Hook to expo-sharing when ready.`)
          }
          hitSlop={8}
          style={[styles.frostBtn, { top: insets.top + 8, right: 16 }]}
        >
          <Share2 size={18} color={INK} strokeWidth={2.2} />
        </Pressable>

        <Pressable
          onPress={() => setFavorite((f) => !f)}
          hitSlop={8}
          style={[styles.frostBtn, { top: insets.top + 64, right: 16 }]}
        >
          <Heart
            size={18}
            color={favorite ? ACCENT : INK}
            fill={favorite ? ACCENT : 'transparent'}
            strokeWidth={2.2}
          />
        </Pressable>
      </YStack>

      <YStack flex={1} bg={CARD} br="$8" mt={-28} px="$5" pt="$5">
        <ScrollView showsVerticalScrollIndicator={false}>
          <XStack ai="flex-start" jc="space-between" gap="$3">
            <YStack flex={1}>
              <Text fontSize={22} fontWeight="700" color={INK} numberOfLines={1}>
                {product.name}
              </Text>
              <XStack ai="center" gap="$1" mt="$2">
                <Star size={14} color={ACCENT} fill={ACCENT} strokeWidth={0} />
                <Text fontSize="$2" color={MUTED}>
                  {rating.toFixed(1)} ({reviews.toLocaleString()})
                </Text>
              </XStack>
            </YStack>
            <XStack ai="baseline" gap="$1">
              <Text fontSize={18} fontWeight="700" color={ACCENT}>
                $
              </Text>
              <Text fontSize={28} fontWeight="800" color={INK} letterSpacing={-0.5}>
                {displayPrice.toFixed(2)}
              </Text>
            </XStack>
          </XStack>

          <YStack height={1} bg={HAIRLINE} my="$4" />

          <YStack mb="$4">
            <Text fontSize="$4" fontWeight="600" color={INK} mb="$2">
              Description
            </Text>
            <Text fontSize="$3" color={MUTED} lineHeight={20}>
              {visibleDescription}
              {needsTruncation ? '… ' : expanded ? ' ' : ''}
              {(needsTruncation || expanded) && (
                <Text
                  fontSize="$3"
                  fontWeight="600"
                  color={ACCENT}
                  onPress={() => setExpanded((e) => !e)}
                >
                  {expanded ? 'Show less' : 'Read More'}
                </Text>
              )}
            </Text>
          </YStack>

          <YStack mb="$5">
            <Text fontSize="$4" fontWeight="600" color={INK} mb="$3">
              Beverage size
            </Text>
            <XStack ai="flex-end" jc="space-between" px="$2">
              {SIZES.map((s) => {
                const active = s.id === size;
                return (
                  <Pressable
                    key={s.id}
                    onPress={() => setSize(s.id)}
                    hitSlop={8}
                    style={styles.sizeBtn}
                  >
                    <YStack ai="center" gap="$2">
                      <YStack
                        width={72}
                        height={72}
                        ai="center"
                        jc="center"
                        style={[
                          styles.cupWrap,
                          active && { borderColor: ACCENT },
                        ]}
                      >
                        <Coffee
                          size={s.iconSize - 14}
                          color={active ? ACCENT : INK}
                          strokeWidth={1.4}
                        />
                        {active && (
                          <YStack
                            position="absolute"
                            bottom={-4}
                            right={-4}
                            width={20}
                            height={20}
                            br="$10"
                            bg={ACCENT}
                            ai="center"
                            jc="center"
                          >
                            <Check size={12} color={INK} strokeWidth={3} />
                          </YStack>
                        )}
                      </YStack>
                      <Text
                        fontSize="$3"
                        color={active ? INK : MUTED}
                        fontWeight={active ? '600' : '400'}
                      >
                        {s.label}
                      </Text>
                    </YStack>
                  </Pressable>
                );
              })}
            </XStack>
          </YStack>
        </ScrollView>

        <XStack
          ai="center"
          gap="$2"
          pt="$3"
          pb={insets.bottom + 12}
          borderTopWidth={1}
          borderColor={HAIRLINE}
        >
          <XStack
            onPress={() => Alert.alert('Customize', 'Brew method, grind, milk — coming soon.')}
            ai="center"
            jc="center"
            gap="$2"
            px="$4"
            py="$3"
            br="$10"
            borderWidth={1}
            borderColor={HAIRLINE}
            pressStyle={{ opacity: 0.7 }}
            cursor="pointer"
          >
            <Text fontSize="$3" color={INK} fontWeight="600">
              Customize
            </Text>
            <ChevronRight size={16} color={INK} strokeWidth={2.2} />
          </XStack>

          <XStack
            flex={1}
            ai="center"
            jc="center"
            gap="$2"
            px="$3"
            py="$3"
            br="$10"
            borderWidth={1}
            borderColor={HAIRLINE}
          >
            <Text fontSize="$3" color={FAINT} fontWeight="500">
              QTY
            </Text>
            <YStack width={1} height={14} bg={HAIRLINE} />
            <Pressable
              onPress={() => setQty(Math.max(1, qty - 1))}
              hitSlop={6}
              disabled={qty <= 1}
              style={{ opacity: qty <= 1 ? 0.35 : 1 }}
            >
              <Minus size={14} color={INK} strokeWidth={2.4} />
            </Pressable>
            <Text fontSize="$4" color={INK} fontWeight="700" minWidth={16} ta="center">
              {qty}
            </Text>
            <Pressable onPress={() => setQty(qty + 1)} hitSlop={6}>
              <Plus size={14} color={INK} strokeWidth={2.4} />
            </Pressable>
          </XStack>

          <Pressable
            onPress={() => {
              add(product.id, qty);
              router.back();
            }}
            hitSlop={8}
            style={styles.cartBtn}
          >
            <ShoppingBag size={20} color={INK} strokeWidth={2.2} />
          </Pressable>
        </XStack>
      </YStack>
    </YStack>
  );
}

const styles = StyleSheet.create({
  hero: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  frostBtn: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(15,13,10,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(255,252,247,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeBtn: {
    flex: 1,
    alignItems: 'center',
  },
  cupWrap: {
    borderWidth: 1.2,
    borderColor: HAIRLINE,
    borderRadius: 20,
    position: 'relative',
  },
  cartBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
