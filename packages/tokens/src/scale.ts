/** Spacing scale (4px base) — keep layouts on a consistent rhythm. */
export const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 56,
  "6xl": 72,
} as const;

/** Corner radii — friendly, rounded, big-target feel. */
export const radii = {
  none: 0,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  pill: 999,
} as const;

/** Type scale (size / lineHeight / weight) shared across platforms. */
export const typography = {
  display: { size: 32, lineHeight: 40, weight: "700" },
  h1: { size: 26, lineHeight: 32, weight: "700" },
  h2: { size: 22, lineHeight: 28, weight: "700" },
  h3: { size: 18, lineHeight: 24, weight: "600" },
  bodyLg: { size: 16, lineHeight: 24, weight: "400" },
  body: { size: 15, lineHeight: 22, weight: "400" },
  bodySm: { size: 13, lineHeight: 18, weight: "400" },
  label: { size: 14, lineHeight: 20, weight: "600" },
  caption: { size: 12, lineHeight: 16, weight: "500" },
  overline: { size: 11, lineHeight: 14, weight: "700" },
} as const;

export type TypographyVariant = keyof typeof typography;

/** Web box-shadow strings (Untitled UI elevation set). */
export const shadowsWeb = {
  xs: "0 1px 2px rgba(16, 24, 40, 0.05)",
  sm: "0 1px 3px rgba(16, 24, 40, 0.10), 0 1px 2px rgba(16, 24, 40, 0.06)",
  md: "0 4px 8px -2px rgba(16, 24, 40, 0.10), 0 2px 4px -2px rgba(16, 24, 40, 0.06)",
  lg: "0 12px 16px -4px rgba(16, 24, 40, 0.08), 0 4px 6px -2px rgba(16, 24, 40, 0.03)",
  xl: "0 20px 24px -4px rgba(16, 24, 40, 0.08), 0 8px 8px -4px rgba(16, 24, 40, 0.03)",
} as const;

/** React Native shadow descriptors (iOS) + elevation (Android). */
export const shadowsNative = {
  xs: { shadowColor: "#101828", shadowOpacity: 0.05, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, elevation: 1 },
  sm: { shadowColor: "#101828", shadowOpacity: 0.08, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 2 },
  md: { shadowColor: "#101828", shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  lg: { shadowColor: "#101828", shadowOpacity: 0.12, shadowRadius: 16, shadowOffset: { width: 0, height: 12 }, elevation: 8 },
  xl: { shadowColor: "#101828", shadowOpacity: 0.16, shadowRadius: 24, shadowOffset: { width: 0, height: 20 }, elevation: 16 },
} as const;

export type Spacing = keyof typeof spacing;
export type Radius = keyof typeof radii;
