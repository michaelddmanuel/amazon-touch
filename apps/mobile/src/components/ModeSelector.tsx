import React from "react";
import { Pressable, View } from "react-native";
import { DELIVERY_MODES, DeliveryMode, formatCurrency, MODE_META } from "@amazon-touch/core";
import { theme } from "@/theme";
import { Icon } from "./Icon";
import { Txt } from "./ui";

interface ModeSelectorProps {
  value: DeliveryMode;
  onChange: (mode: DeliveryMode) => void;
  /** Optional per-mode total + ETA preview. */
  totals?: Record<DeliveryMode, { total: number; etaLabel: string }>;
}

/** Fast / Cheap / Simple delivery picker. */
export function ModeSelector({ value, onChange, totals }: ModeSelectorProps) {
  return (
    <View style={{ flexDirection: "row", gap: theme.spacing.sm }}>
      {DELIVERY_MODES.map((mode) => {
        const meta = MODE_META[mode];
        const active = value === mode;
        const preview = totals?.[mode];
        return (
          <Pressable key={mode} onPress={() => onChange(mode)} style={{ flex: 1 }} hitSlop={4}>
            <View
              style={{
                borderWidth: 1.5,
                borderColor: active ? theme.color.accent : theme.color.border,
                backgroundColor: active ? theme.color.accentSoft : theme.color.surface,
                borderRadius: theme.radii.md,
                padding: theme.spacing.md,
                gap: 4,
                alignItems: "flex-start",
              }}
            >
              <Icon name={meta.icon as never} size={20} color={active ? theme.color.accentText : theme.color.textSecondary} strokeWidth={2} />
              <Txt variant="label" color={active ? theme.color.accentText : theme.color.textPrimary} weight="700">
                {meta.label}
              </Txt>
              <Txt variant="caption" color={theme.color.textTertiary}>
                {meta.tagline}
              </Txt>
              {preview ? (
                <Txt variant="caption" color={active ? theme.color.accentText : theme.color.textSecondary} weight="700">
                  {formatCurrency(preview.total)} · {preview.etaLabel}
                </Txt>
              ) : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
