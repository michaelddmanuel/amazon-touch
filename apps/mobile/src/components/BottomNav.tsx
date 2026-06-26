import React from "react";
import { Pressable, View } from "react-native";
import { router, usePathname } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "@/theme";
import { Icon, IconName } from "./Icon";
import { Txt } from "./ui";

type Tab = { label: string; icon: IconName; path: string; match: (p: string) => boolean };

const TABS: Tab[] = [
  { label: "Home", icon: "home", path: "/", match: (p) => p === "/" },
  { label: "Zones", icon: "nfc", path: "/settings/zones", match: (p) => p.startsWith("/settings/zone") },
  { label: "Guardrails", icon: "shield", path: "/settings/guardrails", match: (p) => p.startsWith("/settings/guardrails") },
  { label: "Account", icon: "user", path: "/settings", match: (p) => p === "/settings" || p.startsWith("/settings/household") },
];

/** Routes where the bottom nav is shown (hidden on modals / order / editor). */
export const NAV_ROUTES = ["/", "/settings", "/settings/zones", "/settings/guardrails", "/settings/household"];

/** Simple persistent bottom tab bar for the app's main sections. */
export function BottomNav() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();

  return (
    <View
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        flexDirection: "row",
        backgroundColor: theme.color.surface,
        borderTopWidth: 1,
        borderTopColor: theme.color.border,
        paddingTop: theme.spacing.sm,
        paddingBottom: insets.bottom || theme.spacing.sm,
      }}
    >
      {TABS.map((tab) => {
        const active = tab.match(pathname);
        const color = active ? theme.color.accentText : theme.color.textTertiary;
        return (
          <Pressable
            key={tab.path}
            onPress={() => {
              if (!active) router.replace(tab.path as never);
            }}
            style={{ flex: 1 }}
            hitSlop={4}
            android_ripple={{ color: "rgba(0,0,0,0.05)", borderless: true }}
          >
            <View style={{ alignItems: "center", gap: 3, paddingVertical: 2 }}>
              <View
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 3,
                  borderRadius: theme.radii.pill,
                  backgroundColor: active ? theme.color.accentSoft : "transparent",
                }}
              >
                <Icon name={tab.icon} size={22} color={color} strokeWidth={active ? 2.2 : 1.8} />
              </View>
              <Txt variant="caption" weight={active ? "700" : "600"} color={color}>
                {tab.label}
              </Txt>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
