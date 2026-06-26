import React from "react";
import Svg, { Circle, Line, Path, Rect } from "react-native-svg";

export type IconName =
  | "home"
  | "search"
  | "basket"
  | "bath"
  | "kitchen"
  | "laundry"
  | "pet"
  | "nursery"
  | "bolt"
  | "tag"
  | "sparkle"
  | "check"
  | "checkCircle"
  | "plus"
  | "minus"
  | "bell"
  | "menu"
  | "chevronRight"
  | "chevronLeft"
  | "chevronDown"
  | "shield"
  | "nfc"
  | "clock"
  | "close"
  | "user"
  | "pin"
  | "trash";

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

/**
 * Hand-authored 24×24 line icons rendered with react-native-svg (no icon font).
 * Crisp on web through react-native-web. Stroke 1.8, round caps/joins.
 */
export function Icon({ name, size = 24, color = "#101828", strokeWidth = 1.8 }: IconProps) {
  const stroke = {
    stroke: color,
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none" as const,
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {render(name, color, stroke)}
    </Svg>
  );
}

type StrokeProps = {
  stroke: string;
  strokeWidth: number;
  strokeLinecap: "round";
  strokeLinejoin: "round";
  fill: "none";
};

function render(name: IconName, color: string, s: StrokeProps): React.ReactNode {
  switch (name) {
    case "home":
      return (
        <>
          <Path d="M3 11l9-8 9 8" {...s} />
          <Path d="M5 10v10h14V10" {...s} />
        </>
      );
    case "search":
      return (
        <>
          <Circle cx={11} cy={11} r={7} {...s} />
          <Line x1={16.5} y1={16.5} x2={21} y2={21} {...s} />
        </>
      );
    case "basket":
      return (
        <>
          <Path d="M5 8h14l-1.1 10.2a2 2 0 0 1-2 1.8H8.1a2 2 0 0 1-2-1.8L5 8z" {...s} />
          <Path d="M9 8a3 3 0 0 1 6 0" {...s} />
        </>
      );
    case "bath":
      return <Path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" {...s} />;
    case "kitchen":
      return (
        <>
          <Path d="M7 3v18" {...s} />
          <Path d="M5 3v4a2 2 0 0 0 4 0V3" {...s} />
          <Path d="M16 3c-1.5 1.6-2 4.2-2 7h4V3" {...s} />
          <Path d="M16 10v11" {...s} />
        </>
      );
    case "laundry":
      return (
        <>
          <Rect x={4} y={3} width={16} height={18} rx={2.5} {...s} />
          <Circle cx={12} cy={13} r={4.2} {...s} />
          <Circle cx={7.5} cy={6.5} r={0.6} fill={color} stroke="none" />
        </>
      );
    case "pet":
      return (
        <>
          <Circle cx={7.5} cy={9.5} r={1.7} {...s} />
          <Circle cx={12} cy={7.8} r={1.8} {...s} />
          <Circle cx={16.5} cy={9.5} r={1.7} {...s} />
          <Path d="M12 12.2c2.6 0 4.5 2.2 4.5 4.4A2.4 2.4 0 0 1 14 19h-4a2.4 2.4 0 0 1-2.5-2.4c0-2.2 1.9-4.4 4.5-4.4z" {...s} />
        </>
      );
    case "nursery":
      return (
        <>
          <Path d="M9 8h6v11a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V8z" {...s} />
          <Path d="M10.5 4h3v1.8a1.5 1.5 0 0 1-3 0V4z" {...s} />
          <Line x1={9} y1={11.5} x2={15} y2={11.5} {...s} />
          <Line x1={9} y1={14.5} x2={15} y2={14.5} {...s} />
        </>
      );
    case "bolt":
      return <Path d="M13 3 4 14h6l-1 7 9-11h-6l1-7z" {...s} />;
    case "tag":
      return (
        <>
          <Path d="M4 4h7l9 9-7 7-9-9V4z" {...s} />
          <Circle cx={7.8} cy={7.8} r={1.2} fill={color} stroke="none" />
        </>
      );
    case "sparkle":
      return (
        <>
          <Path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" {...s} />
          <Path d="M18.5 14.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z" {...s} />
        </>
      );
    case "check":
      return <Path d="M5 12.5l4.5 4.5L19 7" {...s} />;
    case "checkCircle":
      return (
        <>
          <Circle cx={12} cy={12} r={9} {...s} />
          <Path d="M8 12.3l2.6 2.6L16 9.5" {...s} />
        </>
      );
    case "plus":
      return (
        <>
          <Line x1={12} y1={5} x2={12} y2={19} {...s} />
          <Line x1={5} y1={12} x2={19} y2={12} {...s} />
        </>
      );
    case "minus":
      return <Line x1={5} y1={12} x2={19} y2={12} {...s} />;
    case "bell":
      return (
        <>
          <Path d="M6 9a6 6 0 0 1 12 0c0 4.5 2 5.5 2 5.5H4S6 13.5 6 9z" {...s} />
          <Path d="M10 19a2 2 0 0 0 4 0" {...s} />
        </>
      );
    case "menu":
      return (
        <>
          <Line x1={4} y1={7} x2={20} y2={7} {...s} />
          <Line x1={4} y1={12} x2={20} y2={12} {...s} />
          <Line x1={4} y1={17} x2={20} y2={17} {...s} />
        </>
      );
    case "chevronRight":
      return <Path d="M9 6l6 6-6 6" {...s} />;
    case "chevronLeft":
      return <Path d="M15 6l-6 6 6 6" {...s} />;
    case "chevronDown":
      return <Path d="M6 9l6 6 6-6" {...s} />;
    case "shield":
      return (
        <>
          <Path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6l8-3z" {...s} />
          <Path d="M8.5 12l2.3 2.3L15.5 10" {...s} />
        </>
      );
    case "nfc":
      return (
        <>
          <Circle cx={6} cy={12} r={1.2} fill={color} stroke="none" />
          <Path d="M9 7.5a6 6 0 0 1 0 9" {...s} />
          <Path d="M12 5a10 10 0 0 1 0 14" {...s} />
          <Path d="M15 3a13 13 0 0 1 0 18" {...s} />
        </>
      );
    case "clock":
      return (
        <>
          <Circle cx={12} cy={12} r={9} {...s} />
          <Path d="M12 7v5l3.5 2" {...s} />
        </>
      );
    case "close":
      return (
        <>
          <Line x1={6} y1={6} x2={18} y2={18} {...s} />
          <Line x1={18} y1={6} x2={6} y2={18} {...s} />
        </>
      );
    case "user":
      return (
        <>
          <Circle cx={12} cy={8} r={4} {...s} />
          <Path d="M4 21a8 8 0 0 1 16 0" {...s} />
        </>
      );
    case "pin":
      return (
        <>
          <Path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" {...s} />
          <Circle cx={12} cy={9} r={2.5} {...s} />
        </>
      );
    case "trash":
      return (
        <>
          <Path d="M4 7h16" {...s} />
          <Path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" {...s} />
          <Path d="M6 7l1 12a2 2 0 0 0 2 1.8h6a2 2 0 0 0 2-1.8L18 7" {...s} />
        </>
      );
    default:
      return null;
  }
}
