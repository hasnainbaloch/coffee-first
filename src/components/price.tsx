import { Text, type TextProps } from 'tamagui';

interface PriceProps extends Omit<TextProps, 'children'> {
  amount: number;
  currency?: 'USD';
}

const formatters: Record<string, Intl.NumberFormat> = {};

function format(amount: number, currency: 'USD') {
  if (!formatters[currency]) {
    formatters[currency] = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    });
  }
  return formatters[currency]!.format(amount);
}

export function Price({ amount, currency = 'USD', ...rest }: PriceProps) {
  return (
    <Text fontSize="$5" fontWeight="700" {...rest}>
      {format(amount, currency)}
    </Text>
  );
}
