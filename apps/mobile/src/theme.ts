import { light, palette, radii, shadowsNative, spacing, typography } from "@amazon-touch/tokens";

/**
 * App theme = the shared Untitled UI tokens, surfaced in a React Native-friendly shape.
 * Components read `theme.color.*`, `theme.spacing.*`, etc.
 */
export const theme = {
  color: light,
  palette,
  spacing,
  radii,
  type: typography,
  shadow: shadowsNative,
} as const;

export type AppTheme = typeof theme;
