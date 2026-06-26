import { Platform } from "react-native";
import { router } from "expo-router";
import { findZone, ZoneId } from "@amazon-touch/core";

/**
 * NFC abstraction.
 *
 * A real Amazon Touch tag encodes a deep link like `amazontouch://zone/kitchen`.
 * On a dev build you'd start a tag-discovery session with `react-native-nfc-manager`
 * and route on the payload. Expo Go, the iOS simulator, and web can't read tags, so we
 * expose `simulateTap(zoneId)` as the fallback used by the Touch Refill strip.
 *
 * To ship real reads, install `react-native-nfc-manager` + its config plugin, build a
 * dev client, and replace the body of `startTagSession` below. Nothing else changes —
 * both paths funnel into `openZone`, the single navigation point.
 */

export const nfcSupported = Platform.OS === "ios" || Platform.OS === "android";

/** Navigate to a zone's refill sheet (the destination of every Touch trigger). */
export function openZone(zoneId: ZoneId) {
  router.push(`/zone/${zoneId}`);
}

/** Simulation entry point for web / simulator / Expo Go. */
export function simulateTap(zoneId: ZoneId) {
  openZone(zoneId);
}

/** Map a tapped deep link back to a zone id (used by the linking config). */
export function zoneFromDeepLink(url: string): ZoneId | null {
  const match = url.match(/zone\/([a-z]+)/i);
  const zone = match?.[1];
  return zone && findZone(zone) ? (zone as ZoneId) : null;
}

/**
 * Placeholder for the real tag-discovery session. Resolves immediately on
 * unsupported platforms so callers can `await` without branching.
 */
export async function startTagSession(_onZone: (zoneId: ZoneId) => void): Promise<void> {
  if (!nfcSupported) return;
  // Dev-build implementation goes here (react-native-nfc-manager).
}
