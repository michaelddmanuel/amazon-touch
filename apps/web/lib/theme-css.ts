import { light, palette, radii, shadowsWeb, spacing } from "@amazon-touch/tokens";

function kebab(value: string): string {
  return value.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

/**
 * Build the `:root` CSS custom properties straight from the shared design tokens,
 * so the website and the mobile app stay visually in lockstep from one source.
 */
export function rootCssVariables(): string {
  const colors = Object.entries(light)
    .map(([key, value]) => `  --c-${kebab(key)}: ${value};`)
    .join("\n");
  const space = Object.entries(spacing)
    .map(([key, value]) => `  --sp-${key}: ${value}px;`)
    .join("\n");
  const radius = Object.entries(radii)
    .map(([key, value]) => `  --r-${key}: ${value}px;`)
    .join("\n");
  const shadows = Object.entries(shadowsWeb)
    .map(([key, value]) => `  --shadow-${key}: ${value};`)
    .join("\n");

  return `:root{\n${colors}\n${space}\n${radius}\n${shadows}\n  --accent-50:${palette.orange[50]};\n  --ink-900:${palette.ink[900]};\n}`;
}
