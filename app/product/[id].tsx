import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowUpRight,
  Bookmark,
  ChevronLeft,
  Menu as MenuIcon,
  Minus,
  Plus,
  SquarePen,
} from 'lucide-react-native';
import { Text, XStack, YStack } from 'tamagui';
import { getProduct } from '@/api/products';
import { queryKeys } from '@/api/query-keys';
import { GlassPill } from '@/components/glass-pill';
import { useCartStore } from '@/store/cart';
import type { BrewMethod } from '@/types';

const PAGE = '#FFFCF7';
const INK = '#1F1B17';
const MUTED = 'rgba(31,27,23,0.55)';
const HAIRLINE = 'rgba(31,27,23,0.08)';
const ACCENT = '#D08C57';
const NOTE_BG = '#F1E8DC';

const BREW_TIME: Record<BrewMethod, string> = {
  espresso: '30s',
  filter: '4min',
  'french-press': '4min',
  aeropress: '90s',
  'cold-brew': '12h',
};

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const add = useCartStore((s) => s.add);
  const [qty, setQty] = useState(1);
  const [bookmarked, setBookmarked] = useState(false);

  const { data: product, isLoading } = useQuery({
    queryKey: queryKeys.products.detail(id),
    queryFn: () => getProduct(id),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <YStack flex={1} bg={PAGE} ai="center" jc="center">
        <Text color={MUTED}>Loading…</Text>
      </YStack>
    );
  }

  if (!product) {
    return (
      <YStack flex={1} bg={PAGE} ai="center" jc="center">
        <Text fontSize="$8" fontWeight="700" color={INK}>
          Not found
        </Text>
      </YStack>
    );
  }

  const brewTime = BREW_TIME[product.brewMethods[0] ?? 'filter'] ?? '4min';

  return (
    <YStack flex={1} bg={PAGE}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
      >
        {/* Hero image card */}
        <YStack px="$3" pt={insets.top + 8}>
          <YStack height={260} br="$8" ov="hidden" bg="$color2">
            <Image
              source={product.image}
              style={styles.hero}
              contentFit="cover"
              transition={250}
            />
          </YStack>

          {/* Floating buttons over hero */}
          <YStack position="absolute" top={insets.top + 24} left={24}>
            <Pressable onPress={() => router.back()} hitSlop={8}>
              <GlassPill tone="light" style={styles.iconBtn}>
                <ChevronLeft size={20} color={INK} strokeWidth={2.4} />
              </GlassPill>
            </Pressable>
          </YStack>

          <XStack position="absolute" top={insets.top + 24} right={24} gap="$2">
            <Pressable
              onPress={() => Alert.alert('Brewing notes', 'Coming soon.')}
              hitSlop={8}
            >
              <GlassPill tone="light" style={styles.iconBtn}>
                <SquarePen size={18} color={INK} strokeWidth={2.2} />
              </GlassPill>
            </Pressable>
            <Pressable onPress={() => setBookmarked((b) => !b)} hitSlop={8}>
              <GlassPill tone="light" style={styles.iconBtn}>
                <Bookmark
                  size={18}
                  color={bookmarked ? ACCENT : INK}
                  fill={bookmarked ? ACCENT : 'transparent'}
                  strokeWidth={2.2}
                />
              </GlassPill>
            </Pressable>
            <Pressable
              onPress={() =>
                Alert.alert('Share', `Sharing ${product.name}. Hook to expo-sharing when ready.`)
              }
              hitSlop={8}
            >
              <GlassPill tone="light" style={styles.iconBtn}>
                <ArrowUpRight size={18} color={INK} strokeWidth={2.2} />
              </GlassPill>
            </Pressable>
          </XStack>
        </YStack>

        {/* Title + by-line */}
        <YStack px="$5" pt="$6">
          <Text
            fontFamily="serif"
            fontSize={30}
            fontWeight="700"
            color={INK}
            lineHeight={36}
            letterSpacing={-0.5}
          >
            {product.name}
          </Text>

          <XStack ai="center" mt="$3" flexWrap="wrap">
            <Text fontSize="$3" color={MUTED}>
              by {product.origin}
              {'  '}·{'  '}
            </Text>
            <Text
              fontSize="$3"
              color={INK}
              textDecorationLine="underline"
              onPress={() => Alert.alert('Brewing Guide', 'Linked guide coming soon.')}
            >
              See Brewing Guide
            </Text>
          </XStack>

          <Text fontSize="$3" color={MUTED} mt="$4" lineHeight={20}>
            {product.description}
          </Text>

          {/* Stats row */}
          <XStack mt="$5" jc="space-between">
            <Stat label="Roast" value={product.roast.replace('-', ' ')} />
            <Stat label="Brew Time" value={brewTime} />
            <Stat label="Notes" value={String(product.notes.length)} />
            <Stat label="Weight" value={`${product.weightG}g`} />
          </XStack>
        </YStack>

        {/* Tasting Notes section */}
        <YStack mt="$6" pl="$5">
          <XStack ai="center" jc="space-between" pr="$5" mb="$3">
            <Text fontFamily="serif" fontSize={24} fontWeight="700" color={INK} letterSpacing={-0.3}>
              Tasting Notes
            </Text>
            <Pressable
              onPress={() =>
                Alert.alert('Add All', 'Adding all notes to your tasting log — coming soon.')
              }
              hitSlop={8}
            >
              <XStack
                ai="center"
                gap="$1"
                px="$3"
                py="$2"
                br="$10"
                borderWidth={StyleSheet.hairlineWidth}
                borderColor={HAIRLINE}
              >
                <Text fontSize="$3" color={INK} fontWeight="600">
                  Add All
                </Text>
                <Plus size={14} color={INK} strokeWidth={2.4} />
              </XStack>
            </Pressable>
          </XStack>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: 20, gap: 12 }}
          >
            {product.notes.map((note, idx) => (
              <NoteCard key={note} note={note} index={idx} />
            ))}
          </ScrollView>
        </YStack>

        {/* Brew Methods chips */}
        <YStack px="$5" mt="$6">
          <Text
            fontFamily="serif"
            fontSize={20}
            fontWeight="700"
            color={INK}
            letterSpacing={-0.3}
            mb="$3"
          >
            Brew Methods
          </Text>
          <XStack flexWrap="wrap" gap="$2">
            {product.brewMethods.map((b) => (
              <YStack
                key={b}
                px="$3"
                py="$2"
                br="$10"
                borderWidth={StyleSheet.hairlineWidth}
                borderColor={HAIRLINE}
              >
                <Text fontSize="$2" color={INK} tt="capitalize">
                  {b.replace('-', ' ')}
                </Text>
              </YStack>
            ))}
          </XStack>
        </YStack>
      </ScrollView>

      {/* Bottom action bar */}
      <XStack
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        px="$4"
        pb={insets.bottom + 12}
        pt="$3"
        ai="center"
        gap="$2"
        bg={PAGE}
        borderTopWidth={StyleSheet.hairlineWidth}
        borderColor={HAIRLINE}
      >
        {/* Quantity stepper pill */}
        <XStack
          ai="center"
          gap="$2"
          px="$3"
          py="$2"
          br="$10"
          borderWidth={StyleSheet.hairlineWidth}
          borderColor={HAIRLINE}
        >
          <Pressable
            onPress={() => setQty(Math.max(1, qty - 1))}
            hitSlop={6}
            disabled={qty <= 1}
            style={{ opacity: qty <= 1 ? 0.35 : 1 }}
          >
            <Minus size={16} color={INK} strokeWidth={2.4} />
          </Pressable>
          <Text fontSize="$3" color={INK} fontWeight="600">
            Cups for {qty}
          </Text>
          <Pressable onPress={() => setQty(qty + 1)} hitSlop={6}>
            <Plus size={16} color={INK} strokeWidth={2.4} />
          </Pressable>
        </XStack>

        {/* Ask / Customize pill */}
        <Pressable
          onPress={() => Alert.alert('Customize', 'Brew method, grind, milk — coming soon.')}
          hitSlop={4}
        >
          <XStack
            ai="center"
            gap="$2"
            px="$3"
            py="$3"
            br="$10"
            borderWidth={StyleSheet.hairlineWidth}
            borderColor={HAIRLINE}
          >
            <MenuIcon size={16} color={INK} strokeWidth={2.4} />
            <Text fontSize="$3" color={INK} fontWeight="600">
              Ask
            </Text>
          </XStack>
        </Pressable>

        {/* Add to cart (orange CTA) */}
        <Pressable
          onPress={() => {
            add(product.id, qty);
            router.back();
          }}
          hitSlop={4}
          style={styles.cookFill}
        >
          <YStack flex={1} ai="center" jc="center" py="$3" br="$10" bg={ACCENT}>
            <Text fontSize="$4" fontWeight="700" color="#FFFCF7">
              Add to Cart
            </Text>
          </YStack>
        </Pressable>
      </XStack>
    </YStack>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <YStack ai="flex-start">
      <Text fontSize={11} color={MUTED} fontWeight="500">
        {label}
      </Text>
      <Text fontSize="$4" fontWeight="700" color={INK} mt="$1" tt="capitalize">
        {value}
      </Text>
    </YStack>
  );
}

function NoteCard({ note, index }: { note: string; index: number }) {
  // Soft palette of warm tones for the note thumbnails
  const PALETTE = ['#F1E2D0', '#E8D9C4', '#EFD7C6', '#E3D6BF', '#EBDDCC'];
  const bg = PALETTE[index % PALETTE.length] ?? NOTE_BG;

  return (
    <YStack width={92}>
      <YStack
        width={92}
        height={92}
        br="$5"
        bg={bg}
        ai="center"
        jc="center"
        position="relative"
      >
        <Text
          fontSize="$2"
          fontWeight="700"
          color={INK}
          tt="uppercase"
          letterSpacing={1}
          ta="center"
          px="$2"
        >
          {note.split(' ')[0]}
        </Text>

        <YStack position="absolute" top={6} right={6}>
          <GlassPill tone="light" style={styles.notePlus}>
            <Plus size={12} color={INK} strokeWidth={2.4} />
          </GlassPill>
        </YStack>
      </YStack>
      <Text fontSize="$3" color={INK} fontWeight="600" mt="$2" numberOfLines={1} tt="capitalize">
        {note}
      </Text>
      <Text fontSize="$2" color={MUTED} mt="$0.5">
        {index === 0 ? 'primary' : index === 1 ? 'middle' : 'finish'}
      </Text>
    </YStack>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', height: '100%' },
  iconBtn: { width: 36, height: 36, borderRadius: 18 },
  notePlus: { width: 22, height: 22, borderRadius: 11 },
  cookFill: { flex: 1 },
});
