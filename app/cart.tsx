import { Alert, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, ShoppingBag, X } from 'lucide-react-native';
import { Button, Text, XStack, YStack } from 'tamagui';
import { useCartItems } from '@/hooks/use-cart-items';
import { useCartStore } from '@/store/cart';

const FADED = 'rgba(31,27,23,0.22)';
const SUBTLE = 'rgba(31,27,23,0.45)';
const INK = '#1F1B17';

export default function CartScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { items, subtotal, count, isLoading } = useCartItems();
  const remove = useCartStore((s) => s.remove);

  return (
    <YStack flex={1} bg="$background" pt={insets.top}>
      <XStack ai="center" jc="space-between" px="$4" py="$2">
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ChevronLeft size={28} color={INK} strokeWidth={2.4} />
        </Pressable>

        <YStack>
          <ShoppingBag size={24} color={INK} strokeWidth={2.2} />
          {count > 0 && (
            <YStack style={styles.cartBadge}>
              <Text fontSize={9} fontWeight="800" color="#FFFCF7">
                {count}
              </Text>
            </YStack>
          )}
        </YStack>
      </XStack>

      <YStack px="$5" pb="$3" pt="$2">
        <Text fontSize={56} fontWeight="800" color={FADED} letterSpacing={-1.5} lineHeight={56}>
          Your Cart
        </Text>
      </YStack>

      {isLoading ? (
        <YStack flex={1} ai="center" jc="center">
          <Text color={SUBTLE}>Loading…</Text>
        </YStack>
      ) : items.length === 0 ? (
        <YStack flex={1} ai="center" jc="center" px="$5">
          <Text fontSize={24} fontWeight="700" color={INK} mb="$2">
            Empty for now
          </Text>
          <Text fontSize="$4" color={SUBTLE} ta="center">
            Find a roast you love and we&apos;ll handle the rest.
          </Text>
        </YStack>
      ) : (
        <ScrollView
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {items.map((item) => (
            <XStack key={item.id} ai="center" px="$5" py="$3" gap="$3">
              <Pressable onPress={() => remove(item.id)} hitSlop={8} style={styles.removeBtn}>
                <X size={14} color={SUBTLE} strokeWidth={2.4} />
              </Pressable>

              <YStack width={72} height={72} br="$5" ov="hidden">
                <Image
                  source={item.image}
                  style={{ width: '100%', height: '100%' }}
                  contentFit="cover"
                />
              </YStack>

              <YStack flex={1}>
                <Text fontSize="$5" fontWeight="700" color={INK} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text fontSize="$3" color={SUBTLE} mt="$1" tt="capitalize">
                  {item.subtitle}
                </Text>
                <XStack jc="space-between" mt="$2" ai="flex-end">
                  <Text fontSize="$4" color={SUBTLE} fontWeight="500">
                    {item.quantity}x
                  </Text>
                  <Text fontSize="$5" fontWeight="700" color={INK}>
                    ${item.price * item.quantity}
                  </Text>
                </XStack>
              </YStack>
            </XStack>
          ))}
        </ScrollView>
      )}

      <YStack px="$5" pt="$3" pb={insets.bottom + 20} gap="$4">
        <XStack jc="space-between" ai="center" px="$2">
          <Text fontSize={32} fontWeight="800" color={FADED} letterSpacing={-0.5}>
            Total
          </Text>
          <Text fontSize={32} fontWeight="800" color={FADED} letterSpacing={-0.5}>
            ${subtotal}
          </Text>
        </XStack>

        <Button
          size="$6"
          br="$12"
          bg="#FFFCF7"
          borderWidth={0}
          height={64}
          disabled={items.length === 0}
          opacity={items.length === 0 ? 0.45 : 1}
          pressStyle={{ scale: 0.98, opacity: 0.9 }}
          style={styles.buyBtn}
          onPress={() =>
            Alert.alert('Buy', 'Mock checkout. Wire to the real backend when it lands.')
          }
        >
          <Text fontSize={26} fontWeight="800" color={INK} letterSpacing={0.5}>
            BUY
          </Text>
        </Button>
      </YStack>
    </YStack>
  );
}

const styles = StyleSheet.create({
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -6,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 4,
    borderRadius: 8,
    backgroundColor: INK,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: { flex: 1 },
  listContent: { paddingTop: 8, paddingBottom: 16 },
  removeBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(31,27,23,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyBtn: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
});
