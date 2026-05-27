import { useEffect, useState } from 'react';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, StyleSheet } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { CloudMoon } from 'lucide-react-native';
import { Text, XStack, YStack } from 'tamagui';

const { height: SCREEN_H, width: SCREEN_W } = Dimensions.get('window');

const SPLASH_BG = require('../../assets/images/coffee-mobile-720x1280.jpg');

const INK = '#FFFFFF';
const MUTED = 'rgba(255,255,255,0.78)';
const FAINT = 'rgba(255,255,255,0.55)';

interface BrandSplashProps {
  index: number;
  scrollY: SharedValue<number>;
  topInset: number;
  bottomInset: number;
}

function formatNow(now: Date) {
  const time = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  const day = now.toLocaleDateString('en-US', { weekday: 'long' });
  const dd = String(now.getDate()).padStart(2, '0');
  const mmm = now.toLocaleDateString('en-US', { month: 'short' });
  const yy = String(now.getFullYear()).slice(-2);
  return { time, day, date: `${dd} ${mmm} ${yy}` };
}

export function BrandSplash({ index, scrollY, topInset, bottomInset }: BrandSplashProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  const { time, day, date } = formatNow(now);

  const bgStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * SCREEN_H, index * SCREEN_H, (index + 1) * SCREEN_H];
    return {
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            input,
            [-SCREEN_H * 0.15, 0, SCREEN_H * 0.25],
            Extrapolation.CLAMP,
          ),
        },
        { scale: interpolate(scrollY.value, input, [1, 1.05, 1.1], Extrapolation.CLAMP) },
      ],
    };
  });

  const fadeStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * SCREEN_H, index * SCREEN_H, (index + 1) * SCREEN_H];
    return {
      opacity: interpolate(scrollY.value, input, [0, 1, 0], Extrapolation.CLAMP),
    };
  });

  return (
    <YStack width={SCREEN_W} height={SCREEN_H} ov="hidden" bg="#0F0D0A">
      <Animated.View style={[StyleSheet.absoluteFill, bgStyle]}>
        <Image source={SPLASH_BG} style={styles.bg} contentFit="cover" transition={300} />
      </Animated.View>

      <LinearGradient
        colors={['rgba(15,13,10,0.35)', 'rgba(15,13,10,0.15)', 'rgba(15,13,10,0.7)']}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View style={[styles.content, fadeStyle]}>
        <YStack
          position="absolute"
          top={topInset + 60}
          left={32}
          maxWidth={SCREEN_W * 0.6}
        >
          <Text fontSize={42} fontWeight="800" color={INK} letterSpacing={-1.2} lineHeight={48}>
            Coffee Time.
          </Text>

          <XStack ai="center" mt="$5" gap="$3">
            <Text fontSize="$3" color={INK} fontWeight="600">
              pict : subagjav
            </Text>
            <YStack height={1} width={56} bg={INK} />
          </XStack>

          <Text fontSize="$3" color={MUTED} mt="$4" lineHeight={20} fontWeight="500">
            Ketika kata-kata tak lagi banyak bicara,{'\n'}
            secangkir kopi bisa jadi perantara{'\n'}
            dan pencair suasana.
          </Text>

          <Text fontSize="$2" color={FAINT} mt="$6" letterSpacing={0.5}>
            archive | adtgar
          </Text>
        </YStack>

        <YStack
          position="absolute"
          right={26}
          top={SCREEN_H * 0.42}
          ai="center"
          gap="$2"
        >
          <CloudMoon size={28} color={INK} strokeWidth={1.6} />
          <Text fontSize={20} fontWeight="700" color={INK} mt="$1">
            27°C
          </Text>
          <Text fontSize="$3" color={INK} fontWeight="500">
            {day}
          </Text>

          <YStack width={1} height={56} bg={MUTED} mt="$2" />

          <XStack ai="center" gap="$2">
            <Text fontSize="$3" color={INK} fontWeight="500">
              {time}
            </Text>
            <YStack width={6} height={6} br="$10" bg={INK} />
          </XStack>

          <YStack width={1} height={56} bg={MUTED} />

          <Text fontSize="$3" color={INK} fontWeight="500">
            {date}
          </Text>

          <Text fontSize={20} color={MUTED} mt="$2" letterSpacing={2}>
            •••
          </Text>
        </YStack>

        <Text
          position="absolute"
          alignSelf="center"
          left={0}
          right={0}
          ta="center"
          bottom={bottomInset + 36}
          fontSize="$3"
          color={INK}
          fontStyle="italic"
          letterSpacing={0.5}
        >
          #instastories
        </Text>
      </Animated.View>
    </YStack>
  );
}

const styles = StyleSheet.create({
  bg: { width: '100%', height: '100%' },
  content: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});
