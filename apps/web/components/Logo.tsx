import React from "react";

/**
 * Amazon Touch logo lockup. Renders the supplied Amazon wordmark from /public; on
 * dark surfaces it sits on a white plate so the black mark stays legible, with the
 * "touch" product accent alongside.
 */
export function Logo({ height = 22, onDark = false, showTouch = true }: { height?: number; onDark?: boolean; showTouch?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img src="/amazon-logo.png" alt="Amazon" style={{ height, width: "auto", display: "block" }} />;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {onDark ? (
        <span style={{ background: "#fff", borderRadius: 9, padding: "5px 8px", display: "inline-flex" }}>{img}</span>
      ) : (
        img
      )}
      {showTouch ? <span style={{ color: "var(--c-accent)", fontWeight: 800 }}>touch</span> : null}
    </span>
  );
}
