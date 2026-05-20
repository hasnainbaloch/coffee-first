import { useState } from 'react';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { Button, ScrollView, Text, XStack, YStack } from 'tamagui';
import { getProduct } from '@/api/products';
import { queryKeys } from '@/api/query-keys';
import { Badge } from '@/components/badge';
import { Price } from '@/components/price';
import { QuantityStepper } from '@/components/quantity-stepper';
import { useCartStore } from '@/store/cart';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [qty, setQty] = useState(1);
  const add = useCartStore((s) => s.add);

  const { data: product, isLoading } = useQuery({
    queryKey: queryKeys.products.detail(id),
    queryFn: () => getProduct(id),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <YStack flex={1} ai="center" jc="center" bg="$background">
        <Text color="$color10">Loading…</Text>
      </YStack>
    );
  }

  if (!product) {
    return (
      <YStack flex={1} ai="center" jc="center" bg="$background">
        <Text fontSize="$8" fontWeight="600">
          Not found
        </Text>
        <Text color="$color10" mt="$2">
          This bean must have sold out.
        </Text>
      </YStack>
    );
  }

  return (
    <YStack flex={1} bg="$background">
      <ScrollView
        contentContainerStyle={{ paddingBottom: 140 + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        <YStack height={420} bg="$color2">
          <Image
            source={product.image}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
        </YStack>

        <YStack p="$4">
          <XStack gap="$1" mb="$2">
            <Badge label={product.roast} tone="accent" />
            {!product.inStock && <Badge label="Sold out" tone="danger" />}
          </XStack>
          <Text fontSize="$9" fontWeight="700" letterSpacing={-0.3}>
            {product.name}
          </Text>
          <Text fontSize="$4" color="$color10" mt="$1">
            {product.origin} · {product.weightG}g
          </Text>

          <Text fontSize="$4" mt="$4" lineHeight="$2">
            {product.description}
          </Text>

          <YStack mt="$5">
            <Text fontSize={11} fontWeight="700" letterSpacing={1.2} color="$color10" mb="$2">
              TASTING NOTES
            </Text>
            <XStack flexWrap="wrap" gap="$2">
              {product.notes.map((n) => (
                <YStack key={n} px="$3" py="$2" br="$10" bg="$color4">
                  <Text fontSize="$2">{n}</Text>
                </YStack>
              ))}
            </XStack>
          </YStack>

          <YStack mt="$5">
            <Text fontSize={11} fontWeight="700" letterSpacing={1.2} color="$color10" mb="$2">
              BREW METHODS
            </Text>
            <XStack flexWrap="wrap" gap="$2">
              {product.brewMethods.map((b) => (
                <YStack
                  key={b}
                  px="$3"
                  py="$2"
                  br="$10"
                  borderWidth={1}
                  borderColor="$borderColor"
                >
                  <Text fontSize="$2" tt="capitalize">
                    {b.replace('-', ' ')}
                  </Text>
                </YStack>
              ))}
            </XStack>
          </YStack>
        </YStack>
      </ScrollView>

      <YStack
        pos="absolute"
        bottom={0}
        left={0}
        right={0}
        px="$4"
        pt="$4"
        pb={insets.bottom + 12}
        bg="$background"
        borderTopWidth={1}
        borderColor="$borderColor"
      >
        <XStack ai="center" mb="$3">
          <YStack flex={1}>
            <Text fontSize="$2" color="$color10">
              Total
            </Text>
            <Price amount={product.price * qty} fontSize="$7" fontWeight="700" />
          </YStack>
          <QuantityStepper value={qty} onChange={setQty} min={1} />
        </XStack>
        <Button
          size="$5"
          bg="$orange9"
          disabled={!product.inStock}
          opacity={product.inStock ? 1 : 0.5}
          onPress={() => {
            add(product.id, qty);
            router.back();
          }}
        >
          <Text col="white" fontWeight="700" fontSize="$5">
            {product.inStock ? 'Add to cart' : 'Sold out'}
          </Text>
        </Button>
      </YStack>
    </YStack>
  );
}
