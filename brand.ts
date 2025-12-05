// Brand tokens: colors, typography, and helper utilities.
// Update values here to change the site-wide look and feel.
type Rgb = { r: number; g: number; b: number };

const hexToRgb = (hex: string): Rgb => {
  const cleanHex = hex.replace('#', '');
  const normalized = cleanHex.length === 3
    ? cleanHex.split('').map((c) => c + c).join('')
    : cleanHex;

  const value = parseInt(normalized, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
};

export const brandColors = {
  background: '#0B0C10',
  surface: '#121418',
  mist: '#EAEAEA',
  accent: '#FFD505',
  steel: '#2C3035',
  white: '#FFFFFF',
} as const;

export const brandTypography = {
  display: "'Space Grotesk', sans-serif",
  body: "'Manrope', sans-serif",
} as const;

const brandRgbValues = Object.fromEntries(
  Object.entries(brandColors).map(([key, value]) => [key, hexToRgb(value)])
) as Record<keyof typeof brandColors, Rgb>;

const brandRgbStrings = Object.fromEntries(
  Object.entries(brandRgbValues).map(([key, value]) => [key, `${value.r} ${value.g} ${value.b}`])
) as Record<keyof typeof brandColors, string>;

export const brandEffects = {
  accentGlow: (opacity = 0.3) => {
    const { r, g, b } = brandRgbValues.accent;
    return `0 0 10px rgba(${r}, ${g}, ${b}, ${opacity})`;
  },
};

export const applyBrandTokens = () => {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;

  // Expose RGB tokens for Tailwind (supports /opacity utilities).
  Object.entries(brandRgbStrings).forEach(([token, value]) => {
    root.style.setProperty(`--color-${token}`, value);
  });

  // Expose hex tokens for direct CSS/JS usage.
  Object.entries(brandColors).forEach(([token, value]) => {
    root.style.setProperty(`--color-${token}-hex`, value);
  });

  // Fonts
  Object.entries(brandTypography).forEach(([token, value]) => {
    root.style.setProperty(`--font-${token}`, value);
  });
};

export const brand = {
  colors: brandColors,
  typography: brandTypography,
  effects: brandEffects,
};
