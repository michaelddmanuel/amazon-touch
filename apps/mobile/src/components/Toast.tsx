import React, { useEffect, useRef } from "react";
import { Animated, Platform, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "@/theme";
import { useStore } from "@/store";
import { Icon, IconName } from "./Icon";
import { Txt } from "./ui";

const TONE: Record<string, { bg: string; icon: IconName }> = {
  success: { bg: theme.color.success, icon: "checkCircle" },
  info: { bg: theme.color.info, icon: "sparkle" },
  warning: { bg: theme.color.warning, icon: "shield" },
};

/** Single global toast mounted at the root, driven by `store.toast`. */
export function Toast() {
  const { toast } = useStore();
  const insets = useSafeAreaInsets();
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: toast ? 1 : 0,
      duration: 220,
      useNativeDriver: Platform.OS !== "web",
    }).start();
  }, [toast, anim]);

  if (!toast) return null;
  const tone = TONE[toast.tone] ?? TONE.success;

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: "absolute",
        left: theme.spacing.lg,
        right: theme.spacing.lg,
        top: insets.top + theme.spacing.sm,
        opacity: anim,
        transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [-16, 0] }) }],
      }}
    >
      <View
        style={[
          {
            flexDirection: "row",
            alignItems: "center",
            gap: theme.spacing.sm,
            backgroundColor: theme.color.chrome,
            paddingVertical: theme.spacing.md,
            paddingHorizontal: theme.spacing.lg,
            borderRadius: theme.radii.md,
          },
          theme.shadow.lg,
        ]}
      >
        <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: tone.bg, alignItems: "center", justifyContent: "center" }}>
          <Icon name={tone.icon} size={16} color={theme.color.textInverse} strokeWidth={2.2} />
        </View>
        <Txt variant="body" color={theme.color.chromeText} weight="600" style={{ flex: 1 }}>
          {toast.message}
        </Txt>
      </View>
    </Animated.View>
  );
}
