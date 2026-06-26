import React from "react";

export type IconName =
  | "nfc"
  | "bolt"
  | "tag"
  | "sparkle"
  | "check"
  | "checkCircle"
  | "shield"
  | "chevronRight"
  | "bath"
  | "kitchen"
  | "laundry"
  | "pet"
  | "nursery"
  | "clock"
  | "plus"
  | "minus"
  | "pin"
  | "bell"
  | "close";

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

/** Web twin of the mobile icon set — same 24×24 line geometry, plain SVG. */
export function Icon({ name, size = 24, color = "currentColor", strokeWidth = 1.8 }: IconProps) {
  const s: StrokeAttrs = {
    stroke: color,
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      {paths(name, color, s)}
    </svg>
  );
}

/** Stroke attributes common to every SVG element (no element-specific ref). */
type StrokeAttrs = {
  stroke: string;
  strokeWidth: number;
  strokeLinecap: "round";
  strokeLinejoin: "round";
  fill: "none";
};

function paths(name: IconName, color: string, s: StrokeAttrs): React.ReactNode {
  switch (name) {
    case "nfc":
      return (
        <>
          <circle cx={6} cy={12} r={1.2} fill={color} />
          <path d="M9 7.5a6 6 0 0 1 0 9" {...s} />
          <path d="M12 5a10 10 0 0 1 0 14" {...s} />
          <path d="M15 3a13 13 0 0 1 0 18" {...s} />
        </>
      );
    case "bolt":
      return <path d="M13 3 4 14h6l-1 7 9-11h-6l1-7z" {...s} />;
    case "tag":
      return (
        <>
          <path d="M4 4h7l9 9-7 7-9-9V4z" {...s} />
          <circle cx={7.8} cy={7.8} r={1.2} fill={color} />
        </>
      );
    case "sparkle":
      return (
        <>
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" {...s} />
          <path d="M18.5 14.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z" {...s} />
        </>
      );
    case "check":
      return <path d="M5 12.5l4.5 4.5L19 7" {...s} />;
    case "checkCircle":
      return (
        <>
          <circle cx={12} cy={12} r={9} {...s} />
          <path d="M8 12.3l2.6 2.6L16 9.5" {...s} />
        </>
      );
    case "shield":
      return (
        <>
          <path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6l8-3z" {...s} />
          <path d="M8.5 12l2.3 2.3L15.5 10" {...s} />
        </>
      );
    case "chevronRight":
      return <path d="M9 6l6 6-6 6" {...s} />;
    case "bath":
      return <path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" {...s} />;
    case "kitchen":
      return (
        <>
          <path d="M7 3v18" {...s} />
          <path d="M5 3v4a2 2 0 0 0 4 0V3" {...s} />
          <path d="M16 3c-1.5 1.6-2 4.2-2 7h4V3" {...s} />
          <path d="M16 10v11" {...s} />
        </>
      );
    case "laundry":
      return (
        <>
          <rect x={4} y={3} width={16} height={18} rx={2.5} {...s} />
          <circle cx={12} cy={13} r={4.2} {...s} />
          <circle cx={7.5} cy={6.5} r={0.6} fill={color} />
        </>
      );
    case "pet":
      return (
        <>
          <circle cx={7.5} cy={9.5} r={1.7} {...s} />
          <circle cx={12} cy={7.8} r={1.8} {...s} />
          <circle cx={16.5} cy={9.5} r={1.7} {...s} />
          <path d="M12 12.2c2.6 0 4.5 2.2 4.5 4.4A2.4 2.4 0 0 1 14 19h-4a2.4 2.4 0 0 1-2.5-2.4c0-2.2 1.9-4.4 4.5-4.4z" {...s} />
        </>
      );
    case "nursery":
      return (
        <>
          <path d="M9 8h6v11a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V8z" {...s} />
          <path d="M10.5 4h3v1.8a1.5 1.5 0 0 1-3 0V4z" {...s} />
          <path d="M9 11.5h6" {...s} />
          <path d="M9 14.5h6" {...s} />
        </>
      );
    case "clock":
      return (
        <>
          <circle cx={12} cy={12} r={9} {...s} />
          <path d="M12 7v5l3.5 2" {...s} />
        </>
      );
    case "plus":
      return (
        <>
          <path d="M12 5v14" {...s} />
          <path d="M5 12h14" {...s} />
        </>
      );
    case "minus":
      return <path d="M5 12h14" {...s} />;
    case "pin":
      return (
        <>
          <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" {...s} />
          <circle cx={12} cy={9} r={2.5} {...s} />
        </>
      );
    case "bell":
      return (
        <>
          <path d="M6 9a6 6 0 0 1 12 0c0 4.5 2 5.5 2 5.5H4S6 13.5 6 9z" {...s} />
          <path d="M10 19a2 2 0 0 0 4 0" {...s} />
        </>
      );
    case "close":
      return (
        <>
          <path d="M6 6l12 12" {...s} />
          <path d="M18 6 6 18" {...s} />
        </>
      );
    default:
      return null;
  }
}
