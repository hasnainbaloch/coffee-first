import { Pressable, StyleSheet } from 'react-native';
import { Text, XStack } from 'tamagui';

export type TempId = 'hot' | 'cold';

const OPTIONS: { id: TempId; label: string }[] = [
  { id: 'hot', label: 'Hot / Warm' },
  { id: 'cold', label: 'Cold / Ice' },
];

interface TemperatureToggleProps {
  value: TempId;
  onChange: (id: TempId) => void;
  tint?: string;
  mutedTint?: string;
}

export function TemperatureToggle({
  value,
  onChange,
  tint = '#1F1B17',
  mutedTint = 'rgba(31,27,23,0.35)',
}: TemperatureToggleProps) {
  return (
    <XStack
      jc="center"
      ai="center"
      gap="$0"
      borderTopWidth={StyleSheet.hairlineWidth}
      borderColor="rgba(31,27,23,0.12)"
      pt="$3"
    >
      {OPTIONS.map((o, idx) => {
        const active = o.id === value;
        return (
          <XStack key={o.id} ai="center">
            <Pressable onPress={() => onChange(o.id)} hitSlop={8} style={styles.btn}>
              <Text
                fontSize="$4"
                fontWeight={active ? '700' : '500'}
                color={active ? tint : mutedTint}
              >
                {o.label}
              </Text>
            </Pressable>
            {idx === 0 && (
              <Text fontSize="$4" color={mutedTint} mx="$3">
                |
              </Text>
            )}
          </XStack>
        );
      })}
    </XStack>
  );
}

const styles = StyleSheet.create({
  btn: { paddingHorizontal: 4, paddingVertical: 6 },
});
