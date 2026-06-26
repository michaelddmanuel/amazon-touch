"use client";

import { useState } from "react";

const DEVICES = {
  iphone: { label: "iPhone", w: 390, h: 844, radius: 52, island: { w: 116, h: 30, top: 18 } },
  android: { label: "Android", w: 360, h: 800, radius: 36, island: { w: 10, h: 10, top: 14 } },
} as const;

type DeviceKey = keyof typeof DEVICES;

/** Embeds the live Expo web build inside a phone frame — a no-install "live preview". */
export function DeviceFrame({ appUrl }: { appUrl: string }) {
  const [device, setDevice] = useState<DeviceKey>("iphone");
  const [reloadKey, setReloadKey] = useState(0);
  const d = DEVICES[device];
  const isLocal = appUrl.includes("localhost") || appUrl.includes("127.0.0.1");

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, width: "100%" }}>
      {/* Controls */}
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
        <div style={{ display: "inline-flex", gap: 4, background: "var(--c-surface-sunken)", padding: 4, borderRadius: 999, border: "1px solid var(--c-border)" }}>
          {(Object.keys(DEVICES) as DeviceKey[]).map((key) => {
            const active = device === key;
            return (
              <button
                key={key}
                onClick={() => setDevice(key)}
                style={{
                  border: 0,
                  cursor: "pointer",
                  padding: "8px 18px",
                  borderRadius: 999,
                  fontWeight: 700,
                  fontSize: 14,
                  background: active ? "var(--c-surface)" : "transparent",
                  color: active ? "var(--c-text-primary)" : "var(--c-text-tertiary)",
                  boxShadow: active ? "var(--shadow-xs)" : "none",
                }}
              >
                {DEVICES[key].label}
              </button>
            );
          })}
        </div>
        <button className="btn btn-secondary btn-sm" onClick={() => setReloadKey((k) => k + 1)}>
          ↻ Reload
        </button>
        <a className="btn btn-secondary btn-sm" href={appUrl} target="_blank" rel="noreferrer">
          Open fullscreen ↗
        </a>
      </div>

      {/* Device */}
      <div
        style={{
          position: "relative",
          width: `min(${d.w}px, 92vw)`,
          height: `min(${d.h}px, 78vh)`,
          background: "#0b1218",
          borderRadius: d.radius + 12,
          padding: 11,
          boxShadow: "var(--shadow-xl)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: d.island.top,
            left: "50%",
            transform: "translateX(-50%)",
            width: d.island.w,
            height: d.island.h,
            background: "#0b1218",
            borderRadius: 999,
            zIndex: 2,
          }}
        />
        <div style={{ width: "100%", height: "100%", borderRadius: d.radius, overflow: "hidden", background: "var(--c-background)" }}>
          <iframe
            key={`${device}-${reloadKey}`}
            src={appUrl}
            title="Amazon Touch — live app"
            style={{ width: "100%", height: "100%", border: 0, display: "block" }}
          />
        </div>
      </div>

      {isLocal ? (
        <p className="tertiary" style={{ fontSize: 13, textAlign: "center", maxWidth: 440 }}>
          Currently pointing at the local Expo web server. Set <code>NEXT_PUBLIC_APP_URL</code> to your deployed app URL to make this a public live link.
        </p>
      ) : null}
    </div>
  );
}
