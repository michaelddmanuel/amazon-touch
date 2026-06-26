import type { ActivityEntry, Coupon, Guardrails, HouseholdMember } from "./types";
import { palette } from "@amazon-touch/tokens";

/** Demo household used across the app + website. */
export const HOUSEHOLD = {
  id: "hh-demo",
  name: "The Rivera Home",
  address: "1408 Maple Ave, Seattle, WA",
} as const;

export const MEMBERS: HouseholdMember[] = [
  { id: "m-alex", name: "Alex", role: "owner", color: palette.orange[500] },
  { id: "m-sam", name: "Sam", role: "adult", color: palette.blue[500] },
  { id: "m-jordan", name: "Jordan", role: "limited", color: palette.success[500] },
];

/** Household activity feed — surfaces "already ordered" to prevent duplicates. */
export const ACTIVITY: ActivityEntry[] = [
  { id: "a1", memberId: "m-sam", memberName: "Sam", productName: "Paper Towels", daysAgo: 1 },
  { id: "a2", memberId: "m-jordan", memberName: "Jordan", productName: "Dish Soap", daysAgo: 3 },
  { id: "a3", memberId: "m-alex", memberName: "Alex", productName: "Liquid Detergent", daysAgo: 6 },
];

/** Coupon catalog the guardrails engine can auto-apply. */
export const COUPONS: Coupon[] = [
  { code: "STAPLES10", label: "10% off household staples", percentOff: 0.1, minSubtotal: 25 },
  { code: "REFILL5", label: "5% off refills", percentOff: 0.05, minSubtotal: 0 },
  { code: "STOCKUP15", label: "15% off orders over $75", percentOff: 0.15, minSubtotal: 75 },
];

/** Default spend + brand guardrails for the demo household. */
export const DEFAULT_GUARDRAILS: Guardrails = {
  maxBasket: 120,
  approvedBrandsOnly: false,
  approvedBrands: [
    "Charmin",
    "Method",
    "Colgate",
    "Clorox",
    "Dawn",
    "Bounty",
    "Glad",
    "Tide",
    "Downy",
    "Blue Buffalo",
    "Arm & Hammer",
    "Pampers",
    "Huggies",
    "Similac",
    "Peet's",
  ],
  autoCoupons: true,
  highCostThreshold: 75,
};
