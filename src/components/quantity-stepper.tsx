import { Button, Text, XStack } from 'tamagui';
import { Minus, Plus } from 'lucide-react-native';

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
}

export function QuantityStepper({ value, onChange, min = 0, max = 99 }: QuantityStepperProps) {
  return (
    <XStack ai="center" bg="$color4" br="$10" p="$1" gap="$1">
      <Button
        size="$2"
        circular
        chromeless
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
        icon={Minus}
      />
      <Text minWidth={28} ta="center" fontWeight="600">
        {value}
      </Text>
      <Button
        size="$2"
        circular
        chromeless
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
        icon={Plus}
      />
    </XStack>
  );
}
