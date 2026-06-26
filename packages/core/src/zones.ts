import type { Bundle, Zone, ZoneId } from "./types";
import { palette } from "@amazon-touch/tokens";

/** The five physical home zones an NFC tag maps to. */
export const ZONES: Zone[] = [
  {
    id: "bathroom",
    name: "Bathroom",
    room: "Main bath",
    icon: "bath",
    tint: palette.blue[500],
    productIds: ["tp-charmin", "soap-method", "tooth-colgate", "clean-clorox"],
    deepLink: "amazontouch://zone/bathroom",
  },
  {
    id: "kitchen",
    name: "Kitchen",
    room: "Kitchen",
    icon: "kitchen",
    tint: palette.orange[500],
    productIds: ["dish-dawn", "towel-bounty", "trash-glad", "coffee-peets", "ziploc", "foil-reynolds"],
    deepLink: "amazontouch://zone/kitchen",
  },
  {
    id: "laundry",
    name: "Laundry",
    room: "Laundry room",
    icon: "laundry",
    tint: palette.success[500],
    productIds: ["deter-tide", "soft-downy", "pods-tide", "stain-shout"],
    deepLink: "amazontouch://zone/laundry",
  },
  {
    id: "pet",
    name: "Pet",
    room: "Mud room",
    icon: "pet",
    tint: palette.warning[500],
    productIds: ["pet-food-bb", "pet-litter", "pet-treats", "pet-bags"],
    deepLink: "amazontouch://zone/pet",
  },
  {
    id: "nursery",
    name: "Nursery",
    room: "Nursery",
    icon: "nursery",
    tint: "#9E77ED",
    productIds: ["diaper-pampers", "wipes-huggies", "formula", "diaper-cream"],
    deepLink: "amazontouch://zone/nursery",
  },
];

const ZONE_BY_ID = new Map(ZONES.map((z) => [z.id, z]));

export function getZone(id: ZoneId): Zone {
  const zone = ZONE_BY_ID.get(id);
  if (!zone) throw new Error(`Unknown zone id: ${id}`);
  return zone;
}

export function findZone(id: string): Zone | undefined {
  return ZONE_BY_ID.get(id as ZoneId);
}

/** Quick Bundles surfaced on the home screen for one-tap add. */
export const BUNDLES: Bundle[] = [
  { id: "bundle-bathroom", name: "Bathroom Refill", zoneId: "bathroom", icon: "bath", productIds: ["tp-charmin", "soap-method", "clean-clorox"] },
  { id: "bundle-kitchen", name: "Kitchen Refill", zoneId: "kitchen", icon: "kitchen", productIds: ["dish-dawn", "towel-bounty", "trash-glad"] },
  { id: "bundle-pet", name: "Pet Refill", zoneId: "pet", icon: "pet", productIds: ["pet-food-bb", "pet-litter", "pet-bags"] },
];
