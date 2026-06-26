import React from "react";
import { Pressable, View } from "react-native";
import { DeliveryMode, formatCurrency, priceLine, RefillItem } from "@amazon-touch/core";
import { theme } from "@/theme";
import { Icon } from "./Icon";
import { Badge, Stepper, Txt } from "./ui";

interface RefillRowProps {
  item: RefillItem;
  mode: DeliveryMode;
  onToggle: () => void;
  onQuantity: (next: number) => void;
}

/** One selectable line in a zone refill sheet. */
export function RefillRow({ item, mode, onToggle, onQuantity }: RefillRowProps) {
  const unit = priceLine(item.product, mode);
  const low = item.confidence >= 0.75;

  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: theme.spacing.sm }}>
      <Pressable onPress={onToggle} hitSlop={8}>
        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 7,
            borderWidth: 2,
            borderColor: item.selected ? theme.color.accent : theme.color.borderStrong,
            backgroundColor: item.selected ? theme.color.accent : "transparent",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {item.selected ? <Icon name="check" size={15} color={theme.color.textInverse} strokeWidth={3} /> : null}
        </View>
      </Pressable>

      <View
        style={{
          width: 46,
          height: 46,
          borderRadius: theme.radii.md,
          backgroundColor: theme.color.surfaceSunken,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Txt variant="h2">{item.product.image}</Txt>
      </View>

      <View style={{ flex: 1, flexShrink: 1, gap: 3 }}>
        <Txt variant="label" weight="700" numberOfLines={1}>
          {item.product.name}
        </Txt>
        <Txt variant="caption" color={theme.color.textTertiary} numberOfLines={1}>
          {item.product.brand} · {item.product.sizeLabel}
        </Txt>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 2 }}>
          {low ? <Badge label="Running low" tone="warning" /> : null}
          {item.product.trusted ? <Badge label="Instant" tone="success" icon="bolt" /> : <Badge label="Confirm" tone="neutral" />}
        </View>
      </View>

      <View style={{ width: 96, alignItems: "flex-end", gap: 6 }}>
        <Txt variant="label" weight="700">
          {formatCurrency(unit)}
        </Txt>
        <Stepper value={item.quantity} onChange={onQuantity} />
      </View>
    </View>
  );
}
