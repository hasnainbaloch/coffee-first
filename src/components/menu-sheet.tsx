import { useState } from 'react';
import { Image } from 'expo-image';
import { useQuery } from '@tanstack/react-query';
import { Input, Sheet, Text, XStack, YStack } from 'tamagui';
import { searchProducts } from '@/api/products';
import { queryKeys } from '@/api/query-keys';
import { Price } from '@/components/price';
import type { Product } from '@/types';

interface MenuSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (product: Product) => void;
}

export function MenuSheet({ open, onOpenChange, onSelect }: MenuSheetProps) {
  const [q, setQ] = useState('');
  const results = useQuery({
    queryKey: queryKeys.products.search(q),
    queryFn: () => searchProducts(q),
  });

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      snapPoints={[85]}
      modal
      dismissOnSnapToBottom
    >
      <Sheet.Overlay enterStyle={{ opacity: 0 }} exitStyle={{ opacity: 0 }} />
      <Sheet.Handle />
      <Sheet.Frame padding="$4" gap="$3">
        <Text fontSize={28} fontWeight="800" letterSpacing={-0.5}>
          Menu
        </Text>
        <Input
          value={q}
          onChangeText={setQ}
          placeholder="Search beans, origin, notes…"
          size="$4"
          br="$10"
        />
        <Sheet.ScrollView showsVerticalScrollIndicator={false}>
          <YStack gap="$2" pb="$8">
            {(results.data ?? []).map((product) => (
              <XStack
                key={product.id}
                ai="center"
                gap="$3"
                p="$3"
                br="$5"
                bg="$color2"
                pressStyle={{ opacity: 0.7 }}
                onPress={() => {
                  onSelect(product);
                  onOpenChange(false);
                }}
              >
                <YStack width={56} height={56} br="$3" ov="hidden">
                  <Image
                    source={product.image}
                    style={{ width: '100%', height: '100%' }}
                    contentFit="cover"
                  />
                </YStack>
                <YStack flex={1}>
                  <Text fontSize="$5" fontWeight="600" numberOfLines={1}>
                    {product.name}
                  </Text>
                  <Text fontSize="$2" color="$color10" numberOfLines={1}>
                    {product.origin} · {product.roast}
                  </Text>
                </YStack>
                <Price amount={product.price} />
              </XStack>
            ))}
          </YStack>
        </Sheet.ScrollView>
      </Sheet.Frame>
    </Sheet>
  );
}
