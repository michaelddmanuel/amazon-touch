/**
 * Raw color scales — Untitled UI gray ramp + an Amazon-inspired brand/accent system.
 * These are platform-agnostic hex strings consumed by both React Native and the web.
 */

export const gray = {
  25: "#FCFCFD",
  50: "#F9FAFB",
  100: "#F2F4F7",
  200: "#EAECF0",
  300: "#D0D5DD",
  400: "#98A2B3",
  500: "#667085",
  600: "#475467",
  700: "#344054",
  800: "#1D2939",
  900: "#101828",
  950: "#0C111D",
} as const;

/** Amazon "squid ink" navy — used for headers, primary text, and the dark chrome. */
export const ink = {
  50: "#EEF1F4",
  100: "#D5DCE3",
  200: "#AEBCC9",
  300: "#8093A6",
  400: "#5A6E82",
  500: "#3C4F62",
  600: "#2B3B4B",
  700: "#232F3E", // Amazon nav bar
  800: "#1A2530",
  900: "#131A22", // Amazon header
  950: "#0B1218",
} as const;

/** Amazon orange — the "Touch" accent used for highlights and active states. */
export const orange = {
  25: "#FFFAF2",
  50: "#FFF4E5",
  100: "#FFE6C2",
  200: "#FFD49E",
  300: "#FFBC66",
  400: "#FFA63A",
  500: "#FF9900", // Amazon orange
  600: "#E07E00",
  700: "#B86200",
  800: "#8A4A00",
  900: "#5C3100",
} as const;

/** Amazon CTA yellow — high-emphasis "Place order" buttons (dark text on yellow). */
export const yellow = {
  300: "#FFE08A",
  400: "#FFD814", // Amazon "Buy now" yellow
  500: "#F7CA00",
  600: "#E0B500",
} as const;

export const success = {
  50: "#ECFDF3",
  100: "#DCFAE6",
  200: "#ABEFC6",
  500: "#17B26A",
  600: "#079455",
  700: "#067647",
} as const;

export const warning = {
  50: "#FFFAEB",
  100: "#FEF0C7",
  500: "#F79009",
  600: "#DC6803",
  700: "#B54708",
} as const;

export const error = {
  50: "#FEF3F2",
  100: "#FEE4E2",
  500: "#F04438",
  600: "#D92D20",
  700: "#B42318",
} as const;

export const blue = {
  50: "#EFF8FF",
  100: "#D1E9FF",
  500: "#2E90FA",
  600: "#1570EF",
  700: "#175CD3",
} as const;

export const base = {
  white: "#FFFFFF",
  black: "#0C0C0D",
} as const;

export const palette = {
  gray,
  ink,
  orange,
  yellow,
  success,
  warning,
  error,
  blue,
  base,
} as const;

export type Palette = typeof palette;
