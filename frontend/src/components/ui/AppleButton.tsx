import type { ComponentProps } from 'react';
import { GlassButton } from '../liquid-glass';
import { useTheme } from '../../contexts/ThemeContext';
import type { GlassOptics } from '../liquid-glass/glass-layer';

// The app's one glass-button look, modelled on Apple's liquid glass: translucent, lit at the
// rim, label in SF type. `primary` is orange-tinted glass for the main action on a screen;
// `glass` is neutral clear glass for everything else.
type Look = { tint: number; optics: GlassOptics; text: string };

// Light themes need a denser, more saturated glass: a thin tint over a pale page washes out.
const LOOKS: Record<'light' | 'dark', Record<'primary' | 'glass', Look>> = {
  light: {
    primary: {
      tint: 0.92,
      optics: {
        tintColor: '#f97316',
        borderColor: '#ffffff',
        borderAlpha: 0.7,
        borderWidth: 1,
        saturation: 1.15,
        mirror: 0.3,
        shadow: 0.45,
        shadowSoftness: 0.8,
      },
      text: 'text-white! [text-shadow:0_1px_1px_rgba(154,52,18,0.55)]',
    },
    glass: {
      tint: 0.8,
      optics: {
        borderColor: '#ffffff',
        borderAlpha: 0.9,
        frostMix: 1,
        outlineColor: '#000000',
        outlineAlpha: 0.1,
        saturation: 1.1,
        shadow: 0.35,
        shadowSoftness: 0.8,
      },
      text: 'text-neutral-900!',
    },
  },
  dark: {
    primary: {
      tint: 0.8,
      optics: {
        tintColor: '#ff8a1f',
        borderColor: '#ffffff',
        borderAlpha: 0.55,
        borderWidth: 1,
        saturation: 1.4,
        mirror: 0.6,
        dark: { tint: 0.75, borderAlpha: 0.45 },
      },
      text: 'text-white! [text-shadow:0_1px_2px_rgba(120,53,15,0.45)]',
    },
    glass: {
      tint: 0.3,
      optics: { borderColor: '#ffffff', borderAlpha: 0.5, saturation: 1.25, dark: { borderAlpha: 0.3 } },
      text: '',
    },
  },
};

type Props = Omit<ComponentProps<typeof GlassButton>, 'material' | 'tint' | 'optics'> & {
  variant?: 'primary' | 'glass';
};

export function AppleButton({ variant = 'primary', className = '', ...rest }: Props) {
  const { theme } = useTheme();
  const v = LOOKS[theme.appearance][variant];
  return (
    <GlassButton
      material="clear"
      tint={v.tint}
      optics={v.optics}
      className={`tracking-[-0.01em] ${v.text} ${className}`}
      {...rest}
    />
  );
}
