import { base, blue, error, gray, ink, orange, success, warning, yellow } from "./colors";

/**
 * Semantic light theme — maps raw scales to roles the UI references.
 * Light, calm, high-contrast, big-touch-target aesthetic (Untitled UI flavored).
 */
export const light = {
  // Surfaces
  background: gray[50], // app canvas
  surface: base.white, // cards / sheets
  surfaceSunken: gray[100], // inset wells, inputs
  surfaceHover: gray[50],
  overlay: "rgba(16, 24, 40, 0.55)", // modal scrim

  // Dark chrome (top bar / nav)
  chrome: ink[900],
  chromeText: base.white,
  chromeMuted: ink[200],

  // Text
  textPrimary: gray[900],
  textSecondary: gray[600],
  textTertiary: gray[500],
  textPlaceholder: gray[400],
  textInverse: base.white,

  // Borders / hairlines
  border: gray[200],
  borderStrong: gray[300],
  borderFocus: orange[400],

  // Brand accent (Amazon "Touch")
  accent: orange[500],
  accentHover: orange[600],
  accentSoft: orange[50],
  accentSoftBorder: orange[100],
  accentText: orange[700],

  // Primary call-to-action (place order)
  cta: yellow[400],
  ctaHover: yellow[500],
  ctaText: ink[900],

  // Status
  success: success[600],
  successSoft: success[50],
  successText: success[700],
  warning: warning[600],
  warningSoft: warning[50],
  warningText: warning[700],
  danger: error[600],
  dangerSoft: error[50],
  dangerText: error[700],
  info: blue[600],
  infoSoft: blue[50],
  infoText: blue[700],
} as const;

export type Theme = typeof light;
export type ThemeColor = keyof Theme;
