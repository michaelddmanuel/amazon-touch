import React from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleProp,
  Switch,
  Text,
  TextInput,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import type { TypographyVariant } from "@amazon-touch/tokens";
import { theme } from "@/theme";
import { Icon, IconName } from "./Icon";

/* ------------------------------------------------------------------ Text */

interface TxtProps {
  children: React.ReactNode;
  variant?: TypographyVariant;
  color?: string;
  weight?: TextStyle["fontWeight"];
  align?: TextStyle["textAlign"];
  numberOfLines?: number;
  style?: StyleProp<TextStyle>;
}

export function Txt({ children, variant = "body", color, weight, align, numberOfLines, style }: TxtProps) {
  const t = theme.type[variant];
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        {
          fontSize: t.size,
          lineHeight: t.lineHeight,
          fontWeight: (weight ?? t.weight) as TextStyle["fontWeight"],
          color: color ?? theme.color.textPrimary,
          textAlign: align,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

/* ---------------------------------------------------------------- Button */

type ButtonVariant = "primary" | "cta" | "secondary" | "ghost" | "dark";

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  icon?: IconName;
  iconRight?: IconName;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  size?: "md" | "lg";
  style?: StyleProp<ViewStyle>;
}

export function Button({
  label,
  onPress,
  variant = "primary",
  icon,
  iconRight,
  disabled,
  loading,
  fullWidth,
  size = "lg",
  style,
}: ButtonProps) {
  const palette = BUTTON_VARIANTS[variant];
  const height = size === "lg" ? 52 : 44;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      hitSlop={6}
      android_ripple={{ color: "rgba(0,0,0,0.08)" }}
      style={fullWidth ? { width: "100%" } : undefined}
    >
      <View
        style={[
          {
            height,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: theme.spacing.sm,
            paddingHorizontal: theme.spacing["2xl"],
            borderRadius: theme.radii.pill,
            backgroundColor: palette.bg,
            borderWidth: palette.border ? 1.5 : 0,
            borderColor: palette.border,
            opacity: disabled ? 0.45 : 1,
          },
          style,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={palette.fg} />
        ) : (
          <>
            {icon ? <Icon name={icon} size={20} color={palette.fg} strokeWidth={2} /> : null}
            <Txt variant="label" color={palette.fg} weight="700">
              {label}
            </Txt>
            {iconRight ? <Icon name={iconRight} size={20} color={palette.fg} strokeWidth={2} /> : null}
          </>
        )}
      </View>
    </Pressable>
  );
}

const BUTTON_VARIANTS: Record<ButtonVariant, { bg: string; fg: string; border?: string }> = {
  primary: { bg: theme.color.accent, fg: theme.color.textInverse },
  cta: { bg: theme.color.cta, fg: theme.color.ctaText },
  secondary: { bg: theme.color.surface, fg: theme.color.textPrimary, border: theme.color.borderStrong },
  ghost: { bg: "transparent", fg: theme.color.accentText },
  dark: { bg: theme.color.chrome, fg: theme.color.chromeText },
};

/* ------------------------------------------------------------------ Card */

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
  elevation?: "sm" | "md" | "lg";
}

export function Card({ children, style, padded = true, elevation = "sm" }: CardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: theme.color.surface,
          borderRadius: theme.radii.lg,
          borderWidth: 1,
          borderColor: theme.color.border,
          padding: padded ? theme.spacing.lg : 0,
        },
        theme.shadow[elevation],
        style,
      ]}
    >
      {children}
    </View>
  );
}

/* ----------------------------------------------------------------- Badge */

type BadgeTone = "neutral" | "accent" | "success" | "warning" | "info";

export function Badge({ label, tone = "neutral", icon }: { label: string; tone?: BadgeTone; icon?: IconName }) {
  const c = BADGE_TONES[tone];
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        alignSelf: "flex-start",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: theme.radii.pill,
        backgroundColor: c.bg,
      }}
    >
      {icon ? <Icon name={icon} size={13} color={c.fg} strokeWidth={2.2} /> : null}
      <Txt variant="caption" color={c.fg} weight="700">
        {label}
      </Txt>
    </View>
  );
}

const BADGE_TONES: Record<BadgeTone, { bg: string; fg: string }> = {
  neutral: { bg: theme.palette.gray[100], fg: theme.color.textSecondary },
  accent: { bg: theme.color.accentSoft, fg: theme.color.accentText },
  success: { bg: theme.color.successSoft, fg: theme.color.successText },
  warning: { bg: theme.color.warningSoft, fg: theme.color.warningText },
  info: { bg: theme.color.infoSoft, fg: theme.color.infoText },
};

/* --------------------------------------------------------------- Divider */

export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[{ height: 1, backgroundColor: theme.color.border }, style]} />;
}

/* --------------------------------------------------------------- Stepper */

export function Stepper({ value, onChange }: { value: number; onChange: (next: number) => void }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: theme.color.borderStrong,
        borderRadius: theme.radii.pill,
        overflow: "hidden",
      }}
    >
      <StepperButton icon="minus" onPress={() => onChange(Math.max(1, value - 1))} />
      <Txt variant="label" weight="700" style={{ minWidth: 26, textAlign: "center" }}>
        {value}
      </Txt>
      <StepperButton icon="plus" onPress={() => onChange(value + 1)} />
    </View>
  );
}

function StepperButton({ icon, onPress }: { icon: IconName; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} hitSlop={8} android_ripple={{ color: "rgba(0,0,0,0.08)" }}>
      <View style={{ width: 34, height: 34, alignItems: "center", justifyContent: "center" }}>
        <Icon name={icon} size={18} color={theme.color.textPrimary} strokeWidth={2.4} />
      </View>
    </Pressable>
  );
}

/* --------------------------------------------------------------- NavRow */

export function NavRow({
  icon,
  iconTint,
  label,
  sublabel,
  value,
  onPress,
  danger,
}: {
  icon: IconName;
  iconTint?: string;
  label: string;
  sublabel?: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
}) {
  const tint = danger ? theme.color.danger : theme.color.textPrimary;
  return (
    <Pressable onPress={onPress} android_ripple={{ color: "rgba(0,0,0,0.05)" }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md, paddingVertical: theme.spacing.md, paddingHorizontal: theme.spacing.lg }}>
        <View style={{ width: 38, height: 38, borderRadius: theme.radii.md, backgroundColor: (iconTint ?? theme.color.accent) + "1A", alignItems: "center", justifyContent: "center" }}>
          <Icon name={icon} size={20} color={iconTint ?? theme.color.accentText} strokeWidth={1.9} />
        </View>
        <View style={{ flex: 1 }}>
          <Txt variant="label" weight="700" color={tint}>
            {label}
          </Txt>
          {sublabel ? (
            <Txt variant="caption" color={theme.color.textTertiary}>
              {sublabel}
            </Txt>
          ) : null}
        </View>
        {value ? (
          <Txt variant="bodySm" color={theme.color.textSecondary} weight="600">
            {value}
          </Txt>
        ) : null}
        {onPress ? <Icon name="chevronRight" size={20} color={theme.color.textTertiary} /> : null}
      </View>
    </Pressable>
  );
}

/* ------------------------------------------------------------- ToggleRow */

export function ToggleRow({
  label,
  sublabel,
  value,
  onValueChange,
}: {
  label: string;
  sublabel?: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md, paddingVertical: theme.spacing.md }}>
      <View style={{ flex: 1 }}>
        <Txt variant="label" weight="700">
          {label}
        </Txt>
        {sublabel ? (
          <Txt variant="caption" color={theme.color.textTertiary}>
            {sublabel}
          </Txt>
        ) : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: theme.palette.gray[300], true: theme.color.accent }}
        thumbColor={Platform.OS === "android" ? theme.color.surface : undefined}
        ios_backgroundColor={theme.palette.gray[300]}
      />
    </View>
  );
}

/* ------------------------------------------------------------- Segmented */

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <View style={{ flexDirection: "row", backgroundColor: theme.color.surfaceSunken, borderRadius: theme.radii.md, padding: 4, gap: 4 }}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable key={opt.value} onPress={() => onChange(opt.value)} style={{ flex: 1 }} hitSlop={4}>
            <View
              style={[
                {
                  paddingVertical: theme.spacing.sm,
                  borderRadius: theme.radii.sm,
                  alignItems: "center",
                  backgroundColor: active ? theme.color.surface : "transparent",
                },
                active ? theme.shadow.xs : null,
              ]}
            >
              <Txt variant="label" weight="700" color={active ? theme.color.textPrimary : theme.color.textTertiary}>
                {opt.label}
              </Txt>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

/* ------------------------------------------------------------- TextField */

export function TextField({
  value,
  onChangeText,
  placeholder,
  keyboardType,
  prefix,
}: {
  value: string;
  onChangeText: (next: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "numeric";
  prefix?: string;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1.5,
        borderColor: theme.color.border,
        borderRadius: theme.radii.md,
        backgroundColor: theme.color.surface,
        paddingHorizontal: theme.spacing.md,
        height: 48,
      }}
    >
      {prefix ? (
        <Txt variant="label" color={theme.color.textTertiary} weight="700" style={{ marginRight: 4 }}>
          {prefix}
        </Txt>
      ) : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.color.textPlaceholder}
        keyboardType={keyboardType}
        style={[
          { flex: 1, fontSize: theme.type.label.size, fontWeight: "600", color: theme.color.textPrimary },
          Platform.OS === "web" ? ({ outlineStyle: "none" } as object) : null,
        ]}
      />
    </View>
  );
}
