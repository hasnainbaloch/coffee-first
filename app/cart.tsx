import { Alert, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { X } from 'lucide-react-native';
import { Button, Separator, Text, XStack, YStack } from 'tamagui';
import { Price } from '@/components/price';
import { QuantityStepper } from '@/components/quantity-stepper';
import { useCartItems } from '@/hooks/use-cart-items';
import { useCartStore } from '@/store/cart';

export default function CartScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { items, subtotal, count, isLoading } = useCartItems();
  const setQuantity = useCartStore((s) => s.setQuantity);
  const clear = useCartStore((s) => s.clear);
  const remove = useCartStore((s) => s.remove);

  const shipping = subtotal >= 30 ? 0 : 6;
  const total = subtotal + shipping;

  return (
    <YStack flex={1} bg="$background" pt={insets.top}>
      <XStack ai="center" jc="space-between" px="$4" py="$3">
        <Text fontSize={28} fontWeight="800" letterSpacing={-0.5}>
          Cart
        </Text>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <X size={24} color="#1F1B17" />
        </Pressable>
      </XStack>

      {isLoading ? (
        <YStack flex={1} ai="center" jc="center">
          <Text color="$color10">Loading cart…</Text>
        </YStack>
      ) : items.length === 0 ? (
        <YStack flex={1} ai="center" jc="center" px="$5">
          <Text fontSize="$8" fontWeight="700" mb="$2">
            Your cart is empty
          </Text>
          <Text fontSize="$4" color="$color10" ta="center">
            Find a roast you love and we&apos;ll handle the rest.
          </Text>
        </YStack>
      ) : (
        <>
          <YStack flex={1} px="$4" pt="$2">
            {items.map((item) => (
              <XStack
                key={item.product.id}
                p="$3"
                mb="$3"
                bg="$color2"
                br="$5"
                ai="center"
                gap="$3"
              >
                <YStack width={72} height={72} br="$3" ov="hidden">
                  <Image
                    source={item.product.image}
                    style={{ width: '100%', height: '100%' }}
                    contentFit="cover"
                  />
                </YStack>
                <YStack flex={1}>
                  <Text fontSize="$5" fontWeight="600" numberOfLines={1}>
                    {item.product.name}
                  </Text>
                  <Text fontSize="$2" color="$color10" mt="$1" numberOfLines={1}>
                    {item.product.origin}
                  </Text>
                  <XStack ai="center" jc="space-between" mt="$2">
                    <Price amount={item.product.price * item.quantity} />
                    <QuantityStepper
                      value={item.quantity}
                      onChange={(next) =>
                        next <= 0 ? remove(item.product.id) : setQuantity(item.product.id, next)
                      }
                    />
                  </XStack>
                </YStack>
              </XStack>
            ))}

            <Text
              fontSize={11}
              fontWeight="700"
              letterSpacing={1.2}
              color="$red10"
              tt="uppercase"
              mt="$1"
              pressStyle={{ opacity: 0.6 }}
              onPress={() => clear()}
              als="flex-start"
            >
              Clear cart
            </Text>
          </YStack>

          <YStack
            px="$4"
            pt="$4"
            pb={insets.bottom + 20}
            bg="$background"
            borderTopWidth={1}
            borderColor="$borderColor"
          >
            <XStack jc="space-between" mb="$1">
              <Text color="$color10">Subtotal ({count})</Text>
              <Price amount={subtotal} fontSize="$4" fontWeight="600" />
            </XStack>
            <XStack jc="space-between" mb="$3">
              <Text color="$color10">Shipping</Text>
              {shipping === 0 ? (
                <Text color="$green10" fontWeight="600">
                  Free
                </Text>
              ) : (
                <Price amount={shipping} fontSize="$4" fontWeight="600" />
              )}
            </XStack>
            <Separator mb="$3" />
            <XStack jc="space-between" mb="$4">
              <Text fontSize="$6" fontWeight="700">
                Total
              </Text>
              <Price amount={total} fontSize="$6" fontWeight="700" />
            </XStack>
            <Button
              size="$5"
              bg="#1F1B17"
              onPress={() =>
                Alert.alert('Checkout', 'Mock checkout. Wire to the real backend when it lands.')
              }
            >
              <Text col="#FFFCF7" fontWeight="700" fontSize="$5">
                Checkout
              </Text>
            </Button>
            {shipping > 0 && (
              <Text fontSize="$2" color="$color10" ta="center" mt="$2">
                Free shipping over $30 — add ${30 - subtotal} more.
              </Text>
            )}
          </YStack>
        </>
      )}
    </YStack>
  );
}
