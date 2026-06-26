import React, { useEffect, useRef } from "react";
import { Animated, Platform, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { formatCurrency, MODE_META } from "@amazon-touch/core";
import { Icon } from "@/components/Icon";
import { Badge, Button, Card, Divider, Txt } from "@/components/ui";
import { useStore } from "@/store";
import { theme } from "@/theme";

export default function OrderScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { getOrder } = useStore();
  const order = id ? getOrder(id) : undefined;

  const scale = useRef(new Animated.Value(0.6)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, friction: 5, tension: 80, useNativeDriver: Platform.OS !== "web" }),
      Animated.timing(fade, { toValue: 1, duration: 320, useNativeDriver: Platform.OS !== "web" }),
    ]).start();
  }, [scale, fade]);

  if (!order) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: theme.spacing.xl, gap: theme.spacing.md, backgroundColor: theme.color.background }}>
        <Txt variant="h3">Order not found</Txt>
        <Txt variant="bodySm" color={theme.color.textSecondary} align="center">
          The in-memory session may have reset. Start a new refill from home.
        </Txt>
        <Button label="Back home" onPress={() => router.replace("/")} />
      </View>
    );
  }

  const { summary, mode } = order;
  const meta = MODE_META[mode];

  return (
    <View style={{ flex: 1, backgroundColor: theme.color.background }}>
      <View style={{ flex: 1, paddingTop: insets.top + theme.spacing["2xl"], paddingHorizontal: theme.spacing.lg, gap: theme.spacing.lg }}>
        {/* Success */}
        <Animated.View style={{ alignItems: "center", gap: theme.spacing.sm, opacity: fade }}>
          <Animated.View style={{ transform: [{ scale }], width: 84, height: 84, borderRadius: 42, backgroundColor: theme.color.success, alignItems: "center", justifyContent: "center" }}>
            <Icon name="check" size={44} color={theme.color.textInverse} strokeWidth={3} />
          </Animated.View>
          <Txt variant="h1" weight="700">Order placed</Txt>
          <Txt variant="body" color={theme.color.textSecondary} align="center">
            Arriving {summary.etaLabel.toLowerCase()} · {meta.label} delivery
          </Txt>
        </Animated.View>

        {/* ETA card */}
        <Card style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
          <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: theme.color.accentSoft, alignItems: "center", justifyContent: "center" }}>
            <Icon name="clock" size={24} color={theme.color.accentText} strokeWidth={1.9} />
          </View>
          <View style={{ flex: 1 }}>
            <Txt variant="label" weight="700">{summary.etaLabel}</Txt>
            <Txt variant="caption" color={theme.color.textTertiary}>Order #{order.id.replace("ord_", "").toUpperCase()}</Txt>
          </View>
          <Badge label={meta.label} tone="accent" icon={meta.icon as never} />
        </Card>

        {/* Receipt */}
        <Card style={{ gap: theme.spacing.sm }}>
          {summary.lines.map((line) => (
            <View key={line.product.id} style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
              <Txt variant="h3">{line.product.image}</Txt>
              <View style={{ flex: 1 }}>
                <Txt variant="bodySm" weight="600" numberOfLines={1}>{line.product.name}</Txt>
                <Txt variant="caption" color={theme.color.textTertiary}>Qty {line.quantity} · {formatCurrency(line.unitPrice)} ea</Txt>
              </View>
              <Txt variant="bodySm" weight="700">{formatCurrency(line.lineTotal)}</Txt>
            </View>
          ))}

          <Divider style={{ marginVertical: theme.spacing.xs }} />

          <ReceiptRow label="Subtotal" value={formatCurrency(summary.subtotal)} />
          {summary.appliedCoupon ? (
            <ReceiptRow label={`Coupon ${summary.appliedCoupon.code}`} value={`−${formatCurrency(summary.couponDiscount)}`} tone="success" />
          ) : null}
          <ReceiptRow label="Delivery" value={summary.deliveryFee === 0 ? "Free" : formatCurrency(summary.deliveryFee)} />
          {summary.savings > 0 ? <ReceiptRow label="Total savings" value={`−${formatCurrency(summary.savings)}`} tone="success" /> : null}

          <Divider style={{ marginVertical: theme.spacing.xs }} />

          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Txt variant="label" weight="700">Total</Txt>
            <Txt variant="h3" weight="700">{formatCurrency(summary.total)}</Txt>
          </View>
        </Card>
      </View>

      {/* Footer actions */}
      <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.md, paddingBottom: insets.bottom || theme.spacing.lg, gap: theme.spacing.sm }}>
        <Button label="Track order" variant="dark" icon="pin" onPress={() => router.replace("/")} fullWidth />
        <Button label="Done" variant="ghost" onPress={() => router.replace("/")} fullWidth />
      </View>
    </View>
  );
}

function ReceiptRow({ label, value, tone }: { label: string; value: string; tone?: "success" }) {
  const color = tone === "success" ? theme.color.successText : theme.color.textSecondary;
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
      <Txt variant="bodySm" color={theme.color.textSecondary}>{label}</Txt>
      <Txt variant="bodySm" weight="600" color={color}>{value}</Txt>
    </View>
  );
}
