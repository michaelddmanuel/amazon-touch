import React, { useState } from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import {
  ACTIVITY,
  BUNDLES,
  COUPONS,
  decideConfirmation,
  formatCurrency,
  getProduct,
  MEMBERS,
  predictLowItems,
  summarizeBasket,
  ZoneId,
} from "@amazon-touch/core";
import { AppHeader } from "@/components/AppHeader";
import { Icon } from "@/components/Icon";
import { Menu } from "@/components/Menu";
import { Screen } from "@/components/Screen";
import { Badge, Button, Card, Divider, Txt } from "@/components/ui";
import { ZoneStrip } from "@/components/ZoneStrip";
import { simulateTap } from "@/nfc";
import { useStore } from "@/store";
import { theme } from "@/theme";

export default function HomeScreen() {
  const { defaultMode, guardrails, zones, showToast, placeOrder } = useStore();
  const predicted = predictLowItems(4);
  const [menuOpen, setMenuOpen] = useState(false);

  const reorderOne = (productId: string) => {
    const predictedItem = predicted.find((p) => p.product.id === productId);
    const product = getProduct(productId);
    const items = [{ product, quantity: 1 }];
    const summary = summarizeBasket(items, defaultMode, guardrails);
    const decision = decideConfirmation(items, summary.total, guardrails);
    placeOrder({ zoneId: predictedItem?.zoneId ?? null, mode: defaultMode, summary, decision });
    showToast(`Reordered ${product.name} · ${summary.etaLabel}`, "success");
  };

  return (
    <>
      <Screen header={<AppHeader onBell={() => showToast("You're all caught up", "info")} onMenu={() => setMenuOpen(true)} />}>
      {/* Hero — Touch Refill */}
      <Card elevation="md" style={{ gap: theme.spacing.lg }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View style={{ flex: 1, paddingRight: theme.spacing.md }}>
            <Badge label="Tap-to-Refill" tone="accent" icon="nfc" />
            <Txt variant="h2" style={{ marginTop: 6 }}>
              Refill in under 10 seconds
            </Txt>
            <Txt variant="bodySm" color={theme.color.textSecondary} style={{ marginTop: 2 }}>
              Tap a home zone — we already know what's running low.
            </Txt>
          </View>
        </View>
        <ZoneStrip zones={zones} onZone={(zoneId: ZoneId) => simulateTap(zoneId)} />
      </Card>

      {/* Predicted Refills */}
      <SectionHeader title="Running low" caption="Predicted from your usage" />
      <Card padded={false}>
        {predicted.map((p, i) => (
          <View key={p.product.id}>
            {i > 0 ? <Divider style={{ marginLeft: 74 }} /> : null}
            <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md, padding: theme.spacing.md }}>
              <View style={tileStyle}>
                <Txt variant="h2">{p.product.image}</Txt>
              </View>
              <View style={{ flex: 1, gap: 3 }}>
                <Txt variant="label" weight="700" numberOfLines={1}>
                  {p.product.name}
                </Txt>
                <Txt variant="caption" color={theme.color.textTertiary}>
                  {p.product.brand} · out in ~{p.daysUntilEmpty} days
                </Txt>
                <ConfidenceBar value={p.confidence} />
              </View>
              <Pressable onPress={() => reorderOne(p.product.id)} hitSlop={8}>
                <View style={roundAddStyle}>
                  <Icon name="plus" size={20} color={theme.color.textInverse} strokeWidth={2.6} />
                </View>
              </Pressable>
            </View>
          </View>
        ))}
      </Card>

      {/* Quick Bundles */}
      <SectionHeader title="Quick bundles" caption="One tap to refill a whole zone" />
      <View style={{ gap: theme.spacing.md }}>
        {BUNDLES.map((bundle) => {
          const items = bundle.productIds.map((id) => ({ product: getProduct(id), quantity: 1 }));
          const summary = summarizeBasket(items, defaultMode, guardrails);
          return (
            <Pressable key={bundle.id} onPress={() => simulateTap(bundle.zoneId)}>
              <Card style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
                <View style={[tileStyle, { backgroundColor: theme.color.accentSoft }]}>
                  <Icon name={bundle.icon as never} size={24} color={theme.color.accentText} strokeWidth={1.9} />
                </View>
                <View style={{ flex: 1, gap: 3 }}>
                  <Txt variant="label" weight="700">
                    {bundle.name}
                  </Txt>
                  <Txt variant="caption" color={theme.color.textTertiary}>
                    {bundle.productIds.length} items · {formatCurrency(summary.total)}
                  </Txt>
                </View>
                <Icon name="chevronRight" size={20} color={theme.color.textTertiary} />
              </Card>
            </Pressable>
          );
        })}
      </View>

      {/* Household activity */}
      <SectionHeader title="Household activity" caption="Avoid double-buying" />
      <Card padded={false}>
        {ACTIVITY.map((entry, i) => {
          const member = MEMBERS.find((m) => m.id === entry.memberId);
          return (
            <View key={entry.id}>
              {i > 0 ? <Divider style={{ marginLeft: 60 }} /> : null}
              <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md, padding: theme.spacing.md }}>
                <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: member?.color ?? theme.color.accent, alignItems: "center", justifyContent: "center" }}>
                  <Txt variant="caption" color={theme.color.textInverse} weight="700">
                    {entry.memberName.charAt(0)}
                  </Txt>
                </View>
                <Txt variant="bodySm" color={theme.color.textSecondary} style={{ flex: 1 }}>
                  <Txt variant="bodySm" weight="700">{entry.memberName}</Txt> reordered {entry.productName}{" "}
                  {entry.daysAgo === 1 ? "yesterday" : `${entry.daysAgo} days ago`}
                </Txt>
              </View>
            </View>
          );
        })}
      </Card>

      {/* Deals on your staples */}
      <SectionHeader title="Deals on your staples" caption="Auto-applied at checkout" />
      <Card style={{ gap: theme.spacing.md }}>
        {COUPONS.map((c, i) => (
          <View key={c.code}>
            {i > 0 ? <Divider style={{ marginVertical: theme.spacing.sm }} /> : null}
            <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
              <Icon name="tag" size={22} color={theme.color.accent} strokeWidth={1.9} />
              <View style={{ flex: 1 }}>
                <Txt variant="label" weight="700">{c.label}</Txt>
                <Txt variant="caption" color={theme.color.textTertiary}>Code {c.code}</Txt>
              </View>
              <Badge label={`${Math.round(c.percentOff * 100)}% off`} tone="success" />
            </View>
          </View>
        ))}
      </Card>

      <Button label="Manage zones & guardrails" variant="secondary" icon="shield" onPress={() => router.push("/settings")} />
    </Screen>
    <Menu open={menuOpen} onClose={() => setMenuOpen(false)} onTapZone={simulateTap} />
    </>
  );
}

function SectionHeader({ title, caption }: { title: string; caption: string }) {
  return (
    <View style={{ gap: 2, marginTop: theme.spacing.xs }}>
      <Txt variant="h3" weight="700">{title}</Txt>
      <Txt variant="caption" color={theme.color.textTertiary}>{caption}</Txt>
    </View>
  );
}

function ConfidenceBar({ value }: { value: number }) {
  return (
    <View style={{ height: 5, borderRadius: 3, backgroundColor: theme.color.surfaceSunken, overflow: "hidden", marginTop: 3 }}>
      <View style={{ width: `${Math.round(value * 100)}%`, height: "100%", borderRadius: 3, backgroundColor: value >= 0.75 ? theme.color.warning : theme.color.accent }} />
    </View>
  );
}

const tileStyle = {
  width: 46,
  height: 46,
  borderRadius: theme.radii.md,
  backgroundColor: theme.color.surfaceSunken,
  alignItems: "center" as const,
  justifyContent: "center" as const,
};

const roundAddStyle = {
  width: 38,
  height: 38,
  borderRadius: 19,
  backgroundColor: theme.color.accent,
  alignItems: "center" as const,
  justifyContent: "center" as const,
};
