import React, { useMemo, useState } from "react";
import { Modal, Platform, Pressable, ScrollView, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  buildRefillItems,
  decideConfirmation,
  DeliveryMode,
  formatCurrency,
  RefillItem,
  summarizeBasket,
} from "@amazon-touch/core";
import { Icon } from "@/components/Icon";
import { ModeSelector } from "@/components/ModeSelector";
import { RefillRow } from "@/components/RefillRow";
import { Badge, Button, Divider, Txt } from "@/components/ui";
import { useStore } from "@/store";
import { theme } from "@/theme";

export default function ZoneRefillSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { defaultMode, guardrails, getZoneById, placeOrder, showToast } = useStore();
  const zone = getZoneById(id ?? "");

  const [items, setItems] = useState<RefillItem[]>(() => (zone ? buildRefillItems(zone.productIds) : []));
  const [mode, setMode] = useState<DeliveryMode>(defaultMode);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const basketItems = useMemo(
    () => items.filter((i) => i.selected).map((i) => ({ product: i.product, quantity: i.quantity })),
    [items],
  );

  const summaries = useMemo(
    () => ({
      fast: summarizeBasket(basketItems, "fast", guardrails),
      cheap: summarizeBasket(basketItems, "cheap", guardrails),
      simple: summarizeBasket(basketItems, "simple", guardrails),
    }),
    [basketItems, guardrails],
  );
  const summary = summaries[mode];
  const decision = useMemo(
    () => decideConfirmation(basketItems, summary.total, guardrails),
    [basketItems, summary.total, guardrails],
  );

  const totals = {
    fast: { total: summaries.fast.total, etaLabel: summaries.fast.etaLabel },
    cheap: { total: summaries.cheap.total, etaLabel: summaries.cheap.etaLabel },
    simple: { total: summaries.simple.total, etaLabel: summaries.simple.etaLabel },
  };

  if (!zone) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: theme.spacing.xl, gap: theme.spacing.md }}>
        <Txt variant="h3">Zone not found</Txt>
        <Button label="Back home" onPress={() => router.replace("/")} />
      </View>
    );
  }

  const update = (id: string, patch: Partial<RefillItem>) =>
    setItems((prev) => prev.map((it) => (it.product.id === id ? { ...it, ...patch } : it)));

  const haptic = () => {
    if (Platform.OS !== "web") {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch {
        /* no-op on unsupported platforms */
      }
    }
  };

  const doPlace = () => {
    haptic();
    const order = placeOrder({ zoneId: zone.id, mode, summary, decision });
    setConfirmOpen(false);
    router.replace(`/order/${order.id}`);
  };

  const onPlacePress = () => {
    if (basketItems.length === 0) {
      showToast("Select at least one item to refill", "warning");
      return;
    }
    if (decision.mode === "instant") doPlace();
    else setConfirmOpen(true);
  };

  const overBudget = summary.total > guardrails.maxBasket;

  return (
    <View style={{ flex: 1, backgroundColor: theme.color.background }}>
      {/* Sheet header */}
      <View style={{ paddingTop: insets.top + theme.spacing.sm, backgroundColor: theme.color.surface, borderBottomWidth: 1, borderBottomColor: theme.color.border }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: theme.spacing.lg, paddingBottom: theme.spacing.md }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
            <View style={{ width: 44, height: 44, borderRadius: theme.radii.md, backgroundColor: zone.tint + "1A", alignItems: "center", justifyContent: "center" }}>
              <Icon name={zone.icon as never} size={24} color={zone.tint} strokeWidth={1.9} />
            </View>
            <View>
              <Txt variant="h3" weight="700">{zone.name} refill</Txt>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <Icon name="nfc" size={13} color={theme.color.success} strokeWidth={2.2} />
                <Txt variant="caption" color={theme.color.textTertiary}>Tapped just now · {zone.room}</Txt>
              </View>
            </View>
          </View>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: theme.color.surfaceSunken, alignItems: "center", justifyContent: "center" }}>
              <Icon name="close" size={18} color={theme.color.textSecondary} strokeWidth={2.2} />
            </View>
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: theme.spacing.lg, gap: theme.spacing.lg, paddingBottom: theme.spacing["3xl"] }} showsVerticalScrollIndicator={false}>
        {/* Items */}
        <View>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: theme.spacing.xs }}>
            <Txt variant="label" color={theme.color.textSecondary} weight="700">SMART REFILL LIST</Txt>
            <Txt variant="caption" color={theme.color.textTertiary}>{basketItems.length} selected</Txt>
          </View>
          <View style={{ backgroundColor: theme.color.surface, borderRadius: theme.radii.lg, borderWidth: 1, borderColor: theme.color.border, paddingHorizontal: theme.spacing.lg }}>
            {items.map((item, i) => (
              <View key={item.product.id}>
                {i > 0 ? <Divider /> : null}
                <RefillRow
                  item={item}
                  mode={mode}
                  onToggle={() => update(item.product.id, { selected: !item.selected })}
                  onQuantity={(next) => update(item.product.id, { quantity: next, selected: true })}
                />
              </View>
            ))}
          </View>
        </View>

        {/* Mode */}
        <View style={{ gap: theme.spacing.sm }}>
          <Txt variant="label" color={theme.color.textSecondary} weight="700">DELIVERY MODE</Txt>
          <ModeSelector value={mode} onChange={setMode} totals={totals} />
        </View>

        {/* Budget alert */}
        {overBudget ? (
          <View style={{ flexDirection: "row", gap: theme.spacing.sm, backgroundColor: theme.color.warningSoft, borderRadius: theme.radii.md, padding: theme.spacing.md, alignItems: "center" }}>
            <Icon name="shield" size={20} color={theme.color.warningText} strokeWidth={2} />
            <Txt variant="bodySm" color={theme.color.warningText} weight="600" style={{ flex: 1 }}>
              This basket is over your {formatCurrency(guardrails.maxBasket)} cap. A quick confirm is required.
            </Txt>
          </View>
        ) : null}
      </ScrollView>

      {/* Footer */}
      <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.md, paddingBottom: insets.bottom || theme.spacing.lg, backgroundColor: theme.color.surface, borderTopWidth: 1, borderTopColor: theme.color.border, gap: theme.spacing.md }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View>
            <Txt variant="caption" color={theme.color.textTertiary}>Total · {summary.etaLabel}</Txt>
            <Txt variant="h2" weight="700">{formatCurrency(summary.total)}</Txt>
          </View>
          {summary.savings > 0 ? <Badge label={`You save ${formatCurrency(summary.savings)}`} tone="success" icon="tag" /> : null}
        </View>
        <Button
          label={
            basketItems.length === 0
              ? "Select items to refill"
              : decision.mode === "instant"
                ? `Place order · ${formatCurrency(summary.total)}`
                : `Review & confirm · ${formatCurrency(summary.total)}`
          }
          variant="cta"
          icon={decision.mode === "instant" ? "bolt" : "shield"}
          onPress={onPlacePress}
          disabled={basketItems.length === 0}
          fullWidth
        />
      </View>

      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={doPlace}
        reasons={decision.reasons}
        total={summary.total}
      />
    </View>
  );
}

function ConfirmModal({
  open,
  onClose,
  onConfirm,
  reasons,
  total,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  reasons: string[];
  total: number;
}) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={{ flex: 1, backgroundColor: theme.color.overlay }} onPress={onClose} />
      <View style={{ backgroundColor: theme.color.surface, borderTopLeftRadius: theme.radii["2xl"], borderTopRightRadius: theme.radii["2xl"], padding: theme.spacing.xl, paddingBottom: (insets.bottom || theme.spacing.lg) + theme.spacing.md, gap: theme.spacing.lg }}>
        <View style={{ alignItems: "center", gap: 4 }}>
          <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: theme.color.warningSoft, alignItems: "center", justifyContent: "center" }}>
            <Icon name="shield" size={26} color={theme.color.warningText} strokeWidth={2} />
          </View>
          <Txt variant="h3" weight="700">Quick confirm</Txt>
          <Txt variant="bodySm" color={theme.color.textSecondary} align="center">
            A few items need a second look before we place this order.
          </Txt>
        </View>

        <View style={{ gap: theme.spacing.sm }}>
          {reasons.map((reason, i) => (
            <View key={i} style={{ flexDirection: "row", gap: theme.spacing.sm, alignItems: "flex-start" }}>
              <View style={{ marginTop: 3 }}>
                <Icon name="chevronRight" size={16} color={theme.color.accent} strokeWidth={2.4} />
              </View>
              <Txt variant="bodySm" color={theme.color.textPrimary} style={{ flex: 1 }}>{reason}</Txt>
            </View>
          ))}
        </View>

        <View style={{ gap: theme.spacing.sm }}>
          <Button label={`Confirm & place · ${formatCurrency(total)}`} variant="cta" icon="check" onPress={onConfirm} fullWidth />
          <Button label="Keep editing" variant="ghost" onPress={onClose} fullWidth />
        </View>
      </View>
    </Modal>
  );
}
