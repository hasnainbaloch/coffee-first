import type { ReactNode } from 'react';
import { Platform, StyleSheet, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';

type Tone = 'light' | 'dark';

interface GlassPillProps {
  children: ReactNode;
  tone?: Tone;
  intensity?: number;
  style?: ViewStyle | ViewStyle[];
  borderColor?: string;
}

// iOS 26 renders these material tints as the new Liquid Glass.
// On iOS <26 they fall back to UIVisualEffectView UltraThinMaterial.
// On Android, expo-blur uses the dimezis blur view as an approximation.
const IOS_TINT: Record<Tone, 'systemUltraThinMaterialLight' | 'systemUltraThinMaterialDark'> = {
  light: 'systemUltraThinMaterialLight',
  dark: 'systemUltraThinMaterialDark',
};

const BORDER: Record<Tone, string> = {
  light: 'rgba(255,255,255,0.45)',
  dark: 'rgba(255,255,255,0.12)',
};

export function GlassPill({
  children,
  tone = 'light',
  intensity = 60,
  style,
  borderColor,
}: GlassPillProps) {
  const tint = Platform.OS === 'ios' ? IOS_TINT[tone] : tone;
  return (
    <BlurView
      intensity={intensity}
      tint={tint}
      experimentalBlurMethod="dimezisBlurView"
      style={[styles.base, { borderColor: borderColor ?? BORDER[tone] }, style]}
    >
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
  },
});
