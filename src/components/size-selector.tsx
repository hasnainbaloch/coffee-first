import { Coffee } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';
import { Text, XStack, YStack } from 'tamagui';

export type SizeId = 'S' | 'M' | 'L';

export const SIZES: { id: SizeId; label: string; weightG: number; priceDelta: number; icon: number }[] = [
  { id: 'S', label: 'S', weightG: 250, priceDelta: -2, icon: 18 },
  { id: 'M', label: 'M', weightG: 340, priceDelta: 0, icon: 24 },
  { id: 'L', label: 'L', weightG: 500, priceDelta: 4, icon: 30 },
];

interface SizeSelectorProps {
  value: SizeId;
  onChange: (id: SizeId) => void;
  tint?: string;
  mutedTint?: string;
}

export function SizeSelector({
  value,
  onChange,
  tint = '#1F1B17',
  mutedTint = 'rgba(31,27,23,0.35)',
}: SizeSelectorProps) {
  return (
    <XStack gap="$5" jc="center" ai="flex-end">
      {SIZES.map((s) => {
        const active = s.id === value;
        return (
          <Pressable key={s.id} onPress={() => onChange(s.id)} hitSlop={8} style={styles.btn}>
            <YStack ai="center" gap="$1">
              <Coffee size={s.icon} color={active ? tint : mutedTint} strokeWidth={1.8} />
              <Text
                fontSize="$3"
                fontWeight={active ? '700' : '500'}
                color={active ? tint : mutedTint}
                letterSpacing={1}
              >
                {s.label}
              </Text>
            </YStack>
          </Pressable>
        );
      })}
    </XStack>
  );
}

const styles = StyleSheet.create({
  btn: { paddingHorizontal: 4 },
});
