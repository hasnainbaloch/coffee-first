import { Text, XStack } from 'tamagui';

type Tone = 'neutral' | 'accent' | 'success' | 'danger';

const TONES: Record<Tone, { bg: string; color: string }> = {
  neutral: { bg: '$color4', color: '$color11' },
  accent: { bg: '$orange9', color: 'white' },
  success: { bg: '$green9', color: 'white' },
  danger: { bg: '$red9', color: 'white' },
};

interface BadgeProps {
  label: string;
  tone?: Tone;
}

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  const t = TONES[tone];
  return (
    <XStack bg={t.bg} px="$2" py="$1" br="$10" als="flex-start">
      <Text color={t.color} fontSize={10} fontWeight="700" letterSpacing={1} tt="uppercase">
        {label}
      </Text>
    </XStack>
  );
}
