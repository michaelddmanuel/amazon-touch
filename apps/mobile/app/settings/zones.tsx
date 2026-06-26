import React from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { Screen } from "@/components/Screen";
import { SubHeader } from "@/components/SubHeader";
import { Icon, IconName } from "@/components/Icon";
import { Button, Card, Txt } from "@/components/ui";
import { useStore } from "@/store";
import { theme } from "@/theme";

export default function ZonesScreen() {
  const { zones, members, removeZone, showToast } = useStore();

  const ownerLabel = (ownerMemberId?: string | null) => {
    if (!ownerMemberId) return "Shared";
    return members.find((m) => m.id === ownerMemberId)?.name ?? "Shared";
  };

  return (
    <Screen header={<SubHeader title="Zones" subtitle="NFC tags & refill profiles" />}>
      <Button label="Add a zone" variant="primary" icon="plus" onPress={() => router.push("/settings/zone-edit")} fullWidth />

      <View style={{ gap: theme.spacing.md }}>
        {zones.map((zone) => (
          <Card key={zone.id} padded={false}>
            <Pressable onPress={() => router.push({ pathname: "/settings/zone-edit", params: { id: zone.id } })} android_ripple={{ color: "rgba(0,0,0,0.05)" }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md, padding: theme.spacing.lg }}>
                <View style={{ width: 48, height: 48, borderRadius: theme.radii.md, backgroundColor: zone.tint + "1A", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={zone.icon as IconName} size={26} color={zone.tint} strokeWidth={1.9} />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Txt variant="label" weight="700">
                    {zone.name}
                  </Txt>
                  <Txt variant="caption" color={theme.color.textTertiary}>
                    {zone.room} · {zone.productIds.length} items · {ownerLabel(zone.ownerMemberId)}
                  </Txt>
                </View>
                <Pressable
                  onPress={() => {
                    removeZone(zone.id);
                    showToast(`Removed ${zone.name}`, "warning");
                  }}
                  hitSlop={10}
                >
                  <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: theme.color.dangerSoft, alignItems: "center", justifyContent: "center" }}>
                    <Icon name="trash" size={18} color={theme.color.danger} strokeWidth={2} />
                  </View>
                </Pressable>
                <Icon name="chevronRight" size={20} color={theme.color.textTertiary} />
              </View>
            </Pressable>
          </Card>
        ))}
      </View>

      <View style={{ flexDirection: "row", gap: theme.spacing.sm, backgroundColor: theme.color.infoSoft, borderRadius: theme.radii.md, padding: theme.spacing.md }}>
        <Icon name="nfc" size={20} color={theme.color.infoText} strokeWidth={2} />
        <Txt variant="caption" color={theme.color.infoText} style={{ flex: 1 }}>
          Each zone maps to a physical Touch tag. Tapping a tag opens its deep link
          {" "}(amazontouch://zone/&lt;id&gt;) straight to that refill sheet.
        </Txt>
      </View>
    </Screen>
  );
}
