import React from "react";
import { Image, View } from "react-native";
import { theme } from "@/theme";
import { Txt } from "./ui";

// Official Amazon wordmark supplied with the project (LOgo/Amazon_logo.svg.png).
const LOGO = require("../../assets/amazon-logo.png");
const RATIO = 3840 / 1160;

/**
 * Amazon Touch logo lockup. Renders the supplied Amazon wordmark; on dark surfaces
 * it sits on a white plate so the black mark stays legible, with the "touch"
 * product accent alongside.
 */
export function Logo({ height = 22, onDark = true, showTouch = true }: { height?: number; onDark?: boolean; showTouch?: boolean }) {
  const mark = <Image source={LOGO} style={{ height, width: height * RATIO }} resizeMode="contain" accessibilityLabel="Amazon" />;
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      {onDark ? (
        <View style={{ backgroundColor: "#fff", borderRadius: 9, paddingHorizontal: 8, paddingVertical: 5 }}>{mark}</View>
      ) : (
        mark
      )}
      {showTouch ? (
        <Txt variant="h3" weight="700" color={theme.color.accent}>
          touch
        </Txt>
      ) : null}
    </View>
  );
}

