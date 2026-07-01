/**
 * Design tokens — Fast Menu
 * Sincronizado com docs/design-tokens.json e docs/DESIGN.md
 */
export const colors = {
  primary: "#0a0a0a",
  onPrimary: "#ffffff",
  brandGreen: "#00d4a4",
  brandGreenDeep: "#00b48a",
  brandGreenSoft: "#7cebcb",
  brandTag: "#3772cf",
  brandWarn: "#c37d0d",
  brandAnnotate: "#1ba673",
  brandError: "#d45656",
  brandCursor: "#888888",
  heroSkyFrom: "#87a8c8",
  heroSkyTo: "#f5e9d8",
  heroDarkFrom: "#1a3d4a",
  heroDarkTo: "#2d5a4f",
  testimonialOrange: "#f55a3c",
  testimonialOrangeDeep: "#cc3a1f",
  canvas: "#ffffff",
  canvasDark: "#0a0a0a",
  surface: "#f7f7f7",
  surfaceSoft: "#fafafa",
  surfaceCode: "#1c1c1e",
  hairline: "#e5e5e5",
  hairlineSoft: "#ededed",
  hairlineDark: "#1f1f1f",
  ink: "#0a0a0a",
  charcoal: "#1c1c1e",
  steel: "#5a5a5c",
  stone: "#888888",
  muted: "#a8a8aa",
  onDark: "#ffffff",
  onDarkMuted: "#b3b3b3",
};

export const borderRadius = {
  xs: "4px",
  sm: "6px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  xxl: "24px",
  full: "9999px",
};

export const fontFamily = {
  sans: ["Inter", "system-ui", "sans-serif"],
  mono: ["Geist Mono", "ui-monospace", "monospace"],
};

export const tailwindThemeExtend = {
  fontFamily: {
    sans: fontFamily.sans,
    mono: fontFamily.mono,
  },
  borderRadius: {
    xs: borderRadius.xs,
    sm: borderRadius.sm,
    md: borderRadius.md,
    lg: borderRadius.lg,
    xl: borderRadius.xl,
    xxl: borderRadius.xxl,
    full: borderRadius.full,
  },
  colors: {
    primary: colors.primary,
    "on-primary": colors.onPrimary,
    ink: colors.ink,
    canvas: colors.canvas,
    surface: {
      DEFAULT: colors.surface,
      soft: colors.surfaceSoft,
      code: colors.surfaceCode,
    },
    hairline: {
      DEFAULT: colors.hairline,
      soft: colors.hairlineSoft,
      dark: colors.hairlineDark,
    },
    brand: {
      green: colors.brandGreen,
      "green-deep": colors.brandGreenDeep,
      "green-soft": colors.brandGreenSoft,
      tag: colors.brandTag,
      warn: colors.brandWarn,
      annotate: colors.brandAnnotate,
      error: colors.brandError,
    },
    charcoal: colors.charcoal,
    steel: colors.steel,
    stone: colors.stone,
    muted: colors.muted,
    hero: {
      "sky-from": colors.heroSkyFrom,
      "sky-to": colors.heroSkyTo,
      "dark-from": colors.heroDarkFrom,
      "dark-to": colors.heroDarkTo,
    },
  },
};
