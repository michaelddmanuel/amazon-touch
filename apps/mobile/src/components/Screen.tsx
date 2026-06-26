import React from "react";
import { ScrollView, StyleProp, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "@/theme";

interface ScreenProps {
  children: React.ReactNode;
  /** Sticky chrome rendered above the scroll area (e.g. the app header). */
  header?: React.ReactNode;
  /** Fixed footer pinned to the bottom (e.g. a place-order bar). */
  footer?: React.ReactNode;
  scroll?: boolean;
  background?: string;
  contentStyle?: StyleProp<ViewStyle>;
}

export function Screen({ children, header, footer, scroll = true, background, contentStyle }: ScreenProps) {
  const insets = useSafeAreaInsets();

  const body = scroll ? (
    <ScrollView
      contentContainerStyle={[
        { padding: theme.spacing.lg, paddingBottom: 104, gap: theme.spacing.lg },
        contentStyle,
      ]}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[{ flex: 1, padding: theme.spacing.lg, gap: theme.spacing.lg }, contentStyle]}>{children}</View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: background ?? theme.color.background }}>
      <View style={{ paddingTop: insets.top }}>{header}</View>
      <View style={{ flex: 1 }}>{body}</View>
      {footer ? (
        <View
          style={{
            paddingBottom: insets.bottom || theme.spacing.lg,
            paddingTop: theme.spacing.md,
            paddingHorizontal: theme.spacing.lg,
            backgroundColor: theme.color.surface,
            borderTopWidth: 1,
            borderTopColor: theme.color.border,
          }}
        >
          {footer}
        </View>
      ) : null}
    </View>
  );
}
