import React, { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, Modal, Platform, Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { HOUSEHOLD, ZoneId } from "@amazon-touch/core";
import { useStore } from "@/store";
import { theme } from "@/theme";
import { Icon, IconName } from "./Icon";
import { Logo } from "./Logo";
import { Badge, Divider, Txt } from "./ui";

const PANEL_W = Math.min(320, Dimensions.get("window").width * 0.84);

interface MenuProps {
  open: boolean;
  onClose: () => void;
  onTapZone?: (zoneId: ZoneId) => void;
}

const NAV: { icon: IconName; label: string; sublabel: string; path: string }[] = [
  { icon: "home", label: "Home", sublabel: "Refill dashboard", path: "/" },
  { icon: "nfc", label: "Refill zones", sublabel: "NFC tags & profiles", path: "/settings/zones" },
  { icon: "shield", label: "Guardrails", sublabel: "Budget, brands & coupons", path: "/settings/guardrails" },
  { icon: "user", label: "Household", sublabel: "Members & roles", path: "/settings/household" },
  { icon: "sparkle", label: "All settings", sublabel: "Account & defaults", path: "/settings" },
];

/** Slide-out navigation drawer, opened from the app header. */
export function Menu({ open, onClose, onTapZone }: MenuProps) {
  const insets = useSafeAreaInsets();
  const { zones, householdMode } = useStore();
  const [render, setRender] = useState(open);
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (open) {
      setRender(true);
      Animated.timing(anim, { toValue: 1, duration: 220, useNativeDriver: Platform.OS !== "web" }).start();
    } else if (render) {
      Animated.timing(anim, { toValue: 0, duration: 170, useNativeDriver: Platform.OS !== "web" }).start(({ finished }) => {
        if (finished) setRender(false);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!render) return null;

  const go = (path: string) => {
    onClose();
    if (path === "/") router.replace("/");
    else router.push(path as never);
  };

  const tapZone = (zoneId: ZoneId) => {
    onClose();
    onTapZone?.(zoneId);
  };

  return (
    <Modal visible={render} transparent animationType="none" onRequestClose={onClose}>
      <Animated.View style={{ flex: 1, backgroundColor: theme.color.overlay, opacity: anim }}>
        <Pressable style={{ flex: 1 }} onPress={onClose} />
      </Animated.View>

      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: PANEL_W,
          backgroundColor: theme.color.surface,
          transform: [{ translateX: anim.interpolate({ inputRange: [0, 1], outputRange: [-PANEL_W, 0] }) }],
        }}
      >
        {/* Header */}
        <View style={{ backgroundColor: theme.color.chrome, paddingTop: insets.top + theme.spacing.md, paddingBottom: theme.spacing.lg, paddingHorizontal: theme.spacing.lg, gap: theme.spacing.md }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <Logo height={20} onDark />
            <Pressable onPress={onClose} hitSlop={10}>
              <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" }}>
                <Icon name="close" size={18} color={theme.color.chromeText} strokeWidth={2.2} />
              </View>
            </Pressable>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <View style={{ flex: 1 }}>
              <Txt variant="label" color={theme.color.chromeText} weight="700">
                {HOUSEHOLD.name}
              </Txt>
              <Txt variant="caption" color={theme.color.chromeMuted}>
                {HOUSEHOLD.address}
              </Txt>
            </View>
            <Badge label={householdMode === "shared" ? "Shared" : "Solo"} tone="accent" icon="user" />
          </View>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + theme.spacing.lg }} showsVerticalScrollIndicator={false}>
          {/* Quick tap zones */}
          <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.lg, gap: theme.spacing.sm }}>
            <Txt variant="caption" color={theme.color.textTertiary} weight="700">
              TAP A ZONE
            </Txt>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: theme.spacing.sm }}>
              {zones.map((zone) => (
                <Pressable key={zone.id} onPress={() => tapZone(zone.id)} hitSlop={4}>
                  <View style={{ width: 66, alignItems: "center", gap: 6 }}>
                    <View style={{ width: 52, height: 52, borderRadius: theme.radii.lg, backgroundColor: zone.tint + "1A", alignItems: "center", justifyContent: "center" }}>
                      <Icon name={zone.icon as IconName} size={26} color={zone.tint} strokeWidth={1.9} />
                    </View>
                    <Txt variant="caption" weight="600" numberOfLines={1}>
                      {zone.name}
                    </Txt>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          <Divider style={{ marginVertical: theme.spacing.lg }} />

          {/* Nav */}
          <View>
            {NAV.map((item) => (
              <Pressable key={item.path} onPress={() => go(item.path)} android_ripple={{ color: "rgba(0,0,0,0.05)" }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md, paddingVertical: theme.spacing.md, paddingHorizontal: theme.spacing.lg }}>
                  <View style={{ width: 40, height: 40, borderRadius: theme.radii.md, backgroundColor: theme.color.accentSoft, alignItems: "center", justifyContent: "center" }}>
                    <Icon name={item.icon} size={21} color={theme.color.accentText} strokeWidth={1.9} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Txt variant="label" weight="700">
                      {item.label}
                    </Txt>
                    <Txt variant="caption" color={theme.color.textTertiary}>
                      {item.sublabel}
                    </Txt>
                  </View>
                  <Icon name="chevronRight" size={20} color={theme.color.textTertiary} />
                </View>
              </Pressable>
            ))}
          </View>

          <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.lg }}>
            <Txt variant="caption" color={theme.color.textTertiary}>
              Amazon Touch · concept demo · v0.1.0
            </Txt>
          </View>
        </ScrollView>
      </Animated.View>
    </Modal>
  );
}
