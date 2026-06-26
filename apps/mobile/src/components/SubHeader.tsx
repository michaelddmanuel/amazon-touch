import React from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { theme } from "@/theme";
import { Icon } from "./Icon";
import { Txt } from "./ui";

/** Back-navigation header for settings sub-pages (dark Amazon chrome).
 *  Designed to sit in the `Screen` header slot, which provides the top inset. */
export function SubHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: React.ReactNode }) {
  return (
    <View
      style={{
        backgroundColor: theme.color.chrome,
        paddingTop: theme.spacing.sm,
        paddingBottom: theme.spacing.md,
        paddingHorizontal: theme.spacing.lg,
        flexDirection: "row",
        alignItems: "center",
        gap: theme.spacing.md,
      }}
    >
      <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))} hitSlop={10}>
        <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" }}>
          <Icon name="chevronLeft" size={22} color={theme.color.chromeText} strokeWidth={2.2} />
        </View>
      </Pressable>
      <View style={{ flex: 1 }}>
        <Txt variant="h3" color={theme.color.chromeText} weight="700">
          {title}
        </Txt>
        {subtitle ? (
          <Txt variant="caption" color={theme.color.chromeMuted}>
            {subtitle}
          </Txt>
        ) : null}
      </View>
      {right}
    </View>
  );
}
