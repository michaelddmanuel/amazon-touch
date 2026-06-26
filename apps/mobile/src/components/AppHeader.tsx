import React from "react";
import { Pressable, View } from "react-native";
import { HOUSEHOLD } from "@amazon-touch/core";
import { theme } from "@/theme";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { Txt } from "./ui";

/** Dark Amazon-style top chrome: brand + delivery context + notifications. */
export function AppHeader({ onBell, onMenu }: { onBell?: () => void; onMenu?: () => void }) {
  return (
    <View
      style={{
        backgroundColor: theme.color.chrome,
        paddingHorizontal: theme.spacing.lg,
        paddingTop: theme.spacing.sm,
        paddingBottom: theme.spacing.md,
        gap: theme.spacing.sm,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <Logo height={20} onDark />

        <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.lg }}>
          <Pressable onPress={onBell} hitSlop={10}>
            <View>
              <Icon name="bell" size={22} color={theme.color.chromeText} strokeWidth={1.9} />
              <View
                style={{
                  position: "absolute",
                  top: -2,
                  right: -2,
                  width: 9,
                  height: 9,
                  borderRadius: 5,
                  backgroundColor: theme.color.accent,
                  borderWidth: 1.5,
                  borderColor: theme.color.chrome,
                }}
              />
            </View>
          </Pressable>
          <Pressable onPress={onMenu} hitSlop={10}>
            <Icon name="menu" size={24} color={theme.color.chromeText} strokeWidth={2} />
          </Pressable>
        </View>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
        <Icon name="pin" size={14} color={theme.color.accent} strokeWidth={2} />
        <Txt variant="bodySm" color={theme.color.chromeMuted}>
          Deliver to {HOUSEHOLD.name} · {HOUSEHOLD.address}
        </Txt>
      </View>
    </View>
  );
}
