import React from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { DELIVERY_MODES, formatCurrency, HOUSEHOLD, MODE_META } from "@amazon-touch/core";
import { Screen } from "@/components/Screen";
import { SubHeader } from "@/components/SubHeader";
import { Card, Divider, NavRow, Segmented, Txt } from "@/components/ui";
import { useStore } from "@/store";
import { theme } from "@/theme";

export default function SettingsHub() {
  const { householdMode, setHouseholdMode, defaultMode, setDefaultMode, zones, members, guardrails } = useStore();

  return (
    <Screen header={<SubHeader title="Settings" subtitle={HOUSEHOLD.name} />}>
      {/* Account / household mode */}
      <Card style={{ gap: theme.spacing.md }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
          <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: theme.color.accent, alignItems: "center", justifyContent: "center" }}>
            <Txt variant="h3" color={theme.color.textInverse} weight="700">
              {HOUSEHOLD.name.charAt(0)}
            </Txt>
          </View>
          <View style={{ flex: 1 }}>
            <Txt variant="label" weight="700">
              {HOUSEHOLD.name}
            </Txt>
            <Txt variant="caption" color={theme.color.textTertiary}>
              {HOUSEHOLD.address}
            </Txt>
          </View>
        </View>
        <Divider />
        <View style={{ gap: theme.spacing.sm }}>
          <Txt variant="caption" color={theme.color.textSecondary} weight="700">
            ACCOUNT MODE
          </Txt>
          <Segmented
            value={householdMode}
            onChange={setHouseholdMode}
            options={[
              { value: "solo", label: "Solo" },
              { value: "shared", label: "Shared" },
            ]}
          />
          <Txt variant="caption" color={theme.color.textTertiary}>
            {householdMode === "shared"
              ? "Shared graph with duplicate-buy prevention across members."
              : "Single-user mode — just your reorders."}
          </Txt>
        </View>
      </Card>

      {/* Default delivery mode */}
      <Card style={{ gap: theme.spacing.sm }}>
        <Txt variant="caption" color={theme.color.textSecondary} weight="700">
          DEFAULT DELIVERY MODE
        </Txt>
        <Segmented
          value={defaultMode}
          onChange={setDefaultMode}
          options={DELIVERY_MODES.map((m) => ({ value: m, label: MODE_META[m].label }))}
        />
        <Txt variant="caption" color={theme.color.textTertiary}>
          {MODE_META[defaultMode].tagline} — used when you tap a zone.
        </Txt>
      </Card>

      {/* Manage */}
      <Card padded={false}>
        <NavRow icon="nfc" label="Zones" sublabel="NFC tags & refill profiles" value={`${zones.length}`} onPress={() => router.push("/settings/zones")} />
        <Divider style={{ marginLeft: 68 }} />
        <NavRow icon="shield" iconTint={theme.color.success} label="Guardrails" sublabel="Budget, brands & coupons" value={formatCurrency(guardrails.maxBasket)} onPress={() => router.push("/settings/guardrails")} />
        <Divider style={{ marginLeft: 68 }} />
        <NavRow icon="user" iconTint={theme.color.info} label="Household" sublabel="Members & roles" value={`${members.length}`} onPress={() => router.push("/settings/household")} />
      </Card>

      <Txt variant="caption" color={theme.color.textTertiary} align="center">
        Amazon Touch · concept demo · v0.1.0
      </Txt>
    </Screen>
  );
}
