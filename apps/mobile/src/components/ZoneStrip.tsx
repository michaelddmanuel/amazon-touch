import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { Zone, ZoneId } from "@amazon-touch/core";
import { theme } from "@/theme";
import { Icon, IconName } from "./Icon";
import { Txt } from "./ui";

/** Hero "Touch Refill" strip: tap a zone (or a real NFC tag) to open its refill sheet. */
export function ZoneStrip({ zones, onZone }: { zones: Zone[]; onZone: (zoneId: ZoneId) => void }) {
  return (
    <View style={{ gap: theme.spacing.md }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
        <Icon name="nfc" size={18} color={theme.color.accent} strokeWidth={2.2} />
        <Txt variant="bodySm" color={theme.color.textSecondary} weight="600">
          Tap a zone or scan a Touch tag
        </Txt>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: theme.spacing.md, paddingRight: theme.spacing.md }}
      >
        {zones.map((zone) => (
          <Pressable key={zone.id} onPress={() => onZone(zone.id)} hitSlop={4}>
            <View style={{ width: 92, alignItems: "center", gap: 8 }}>
              <View
                style={[
                  {
                    width: 76,
                    height: 76,
                    borderRadius: theme.radii.xl,
                    backgroundColor: theme.color.surface,
                    borderWidth: 1,
                    borderColor: theme.color.border,
                    alignItems: "center",
                    justifyContent: "center",
                  },
                  theme.shadow.sm,
                ]}
              >
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: theme.radii.lg,
                    backgroundColor: zone.tint + "1A",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name={zone.icon as IconName} size={26} color={zone.tint} strokeWidth={1.9} />
                </View>
              </View>
              <Txt variant="caption" weight="700" align="center">
                {zone.name}
              </Txt>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
